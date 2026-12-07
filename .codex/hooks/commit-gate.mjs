import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('../../', import.meta.url))
const stateDir = join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'commit-gate-state')
const commitMarker = '(commit)'
const approvalRequired = 'Commit blocked. End your commit request with (commit) in the same turn.'

const gitOptionsWithValues = new Set([
  '-C',
  '-c',
  '--git-dir',
  '--work-tree',
  '--namespace',
  '--config-env',
])
const gitInspectionOptions = new Set([
  '-h',
  '--help',
  '-v',
  '--version',
  '--exec-path',
  '--html-path',
  '--man-path',
  '--info-path',
])
const gitCommandsWithoutCommits = new Set([
  'add',
  'apply',
  'blame',
  'branch',
  'cat-file',
  'check-attr',
  'check-ignore',
  'check-ref-format',
  'checkout',
  'clone',
  'clean',
  'config',
  'describe',
  'diff',
  'diff-files',
  'diff-index',
  'diff-tree',
  'fetch',
  'for-each-ref',
  'grep',
  'help',
  'init',
  'log',
  'ls-files',
  'ls-remote',
  'ls-tree',
  'merge-base',
  'mv',
  'push',
  'remote',
  'reset',
  'restore',
  'rev-list',
  'rev-parse',
  'rm',
  'show',
  'show-ref',
  'status',
  'switch',
  'tag',
  'update-index',
  'update-ref',
  'worktree',
  'write-tree',
])

const githubCommitTools =
  /(?:^|__|_)(?:create_commit|create_file|update_file|delete_file|push_files|merge_pull_request|create_or_update_file_contents)$/i
const gitExecutable = /^git(?:\.exe|\.cmd|\.bat)?$/i
const standaloneGitCommit = /^git-commit(?:-tree)?(?:\.exe|\.cmd|\.bat)?$/i
const shellExecutable = /^(?:bash|sh|zsh|cmd|powershell|pwsh)(?:\.exe)?$/i
const commandBoundary = /^[;&|\r\n(){}]$/
const shellWord = /(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s"';&|()<>{}])+|[;&|\r\n(){}]/g

function commandName(word) {
  return word.split(/[\\/]/).at(-1).replace(/[`^]/g, '')
}

function gitRequiresApproval(words, executableIndex) {
  for (let index = executableIndex + 1; index < words.length; index += 1) {
    const word = words[index].replace(/[`^]/g, '')
    if (gitInspectionOptions.has(word)) return false
    if (gitOptionsWithValues.has(word)) {
      index += 1
      continue
    }
    if (word.startsWith('-')) continue

    // Unknown Git subcommands include aliases, which can expand to a commit.
    return !gitCommandsWithoutCommits.has(word.toLowerCase())
  }
  return false
}

function shellRequiresApproval(command) {
  const pendingCommands = [command]
  while (pendingCommands.length) {
    const words = pendingCommands.pop().match(shellWord) || []
    let segment = []
    for (const word of [...words, '\n']) {
      if (!commandBoundary.test(word)) {
        segment.push(
          word.replace(
            /"([^"\r\n]*)"|'([^'\r\n]*)'/g,
            (_match, double, single) => double ?? single,
          ),
        )
        continue
      }

      const executables = segment.map(commandName)
      const gitIndex = executables.findIndex(
        (name) => gitExecutable.test(name) || standaloneGitCommit.test(name),
      )
      if (gitIndex !== -1) {
        const command = executables[gitIndex]
        if (standaloneGitCommit.test(command) || gitRequiresApproval(segment, gitIndex)) return true
      } else if (executables.some((name) => shellExecutable.test(name))) {
        // A nested shell can receive an entire command as one quoted argument.
        pendingCommands.push(...segment.filter((argument) => /\s/.test(argument)))
      }
      segment = []
    }
  }
  return false
}

function hasMarker(prompt) {
  if (typeof prompt !== 'string') return false
  const text = prompt.trimEnd()
  const hasSuffix =
    text.endsWith(commitMarker) && text.slice(0, -commitMarker.length).trim().length > 0
  const lastLine = text.split(/\r?\n/).at(-1).trimStart()
  const fenceCount = (text.match(/^\s*(?:`{3,}|~{3,})/gm) || []).length
  return hasSuffix && !lastLine.startsWith('>') && fenceCount % 2 === 0
}

export function checkHook(input, storage = stateDir) {
  if (!input || typeof input !== 'object') throw new Error('Invalid hook event.')
  const { hook_event_name: event, session_id: session, turn_id: turn } = input
  if (typeof session !== 'string' || !session || typeof turn !== 'string' || !turn) {
    throw new Error('Missing Codex session or turn ID.')
  }

  const sessionKey = createHash('sha256')
    .update(projectRoot)
    .update('\0')
    .update(session)
    .digest('hex')
  const receipt = join(storage, sessionKey)
  if (event === 'UserPromptSubmit') {
    rmSync(receipt, { force: true })
    if (hasMarker(input.prompt)) {
      mkdirSync(storage, { recursive: true, mode: 0o700 })
      writeFileSync(receipt, turn, { flag: 'wx', mode: 0o600 })
    }
    return null
  }

  if (event !== 'PreToolUse' || typeof input.tool_name !== 'string') {
    throw new Error('Unexpected Codex hook event.')
  }
  const isShell = input.tool_name === 'Bash' || input.tool_name === 'exec_command'
  if (isShell && typeof input.tool_input?.command !== 'string')
    throw new Error('Missing shell command.')
  const requiresApproval = isShell
    ? shellRequiresApproval(input.tool_input.command)
    : input.tool_name.startsWith('mcp__') &&
      /github/i.test(input.tool_name) &&
      githubCommitTools.test(input.tool_name)
  if (!requiresApproval) return null

  try {
    return readFileSync(receipt, 'utf8') === turn ? null : approvalRequired
  } catch {
    return approvalRequired
  }
}

if (import.meta.main) {
  const block = (reason) =>
    process.stdout.write(`${JSON.stringify({ decision: 'block', reason })}\n`)
  try {
    const reason = checkHook(JSON.parse(readFileSync(0, 'utf8')))
    if (reason) block(reason)
  } catch {
    block('Commit authorization could not be checked.')
  }
}
