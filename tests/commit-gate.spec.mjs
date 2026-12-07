// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { checkHook } from '../.codex/hooks/commit-gate.mjs'

const session = { session_id: 'commit-session', turn_id: 'commit-turn' }

describe('Codex commit gate', () => {
  let state

  beforeEach(() => {
    state = mkdtempSync(join(tmpdir(), 'review-bridge-demo-commit-gate-'))
  })

  afterEach(() => {
    rmSync(state, { recursive: true, force: true })
  })

  const prompt = (text, ids = session) => ({
    ...ids,
    hook_event_name: 'UserPromptSubmit',
    prompt: text,
  })
  const shell = (command, ids = session) => ({
    ...ids,
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command },
  })

  it('blocks direct and wrapped commit commands without a marker', () => {
    for (const command of [
      'git commit --amend --no-verify',
      'git status; git -C "D:/demo repo" -c core.hooksPath=none commit',
      '& "C:\\Program Files\\Git\\cmd\\git.exe" commit-tree HEAD^{tree}',
      'cmd.exe /c "git commit -m example"',
      'git ci -m example',
      'git commit -m "(commit)"',
    ]) {
      expect(checkHook(shell(command), state), command).toMatch(/Commit blocked/)
    }
  })

  it('continues ordinary Git operations covered by the existing project rules', () => {
    for (const command of [
      'git status',
      'git -C repo log --grep="git commit"',
      'git add -- README.md',
      'git push origin master',
      'npm run verify',
    ]) {
      expect(checkHook(shell(command), state), command).toBeNull()
    }
  })

  it('accepts the exact suffix only from the current user turn', () => {
    checkHook(prompt('提交目前的改動(commit)'), state)
    expect(checkHook(shell('git commit'), state)).toBeNull()

    checkHook(prompt('提交目前的改動 (commit)  '), state)
    expect(checkHook(shell('git commit'), state)).toBeNull()
    expect(checkHook(shell('git commit', { ...session, turn_id: 'later-turn' }), state)).toMatch(
      /Commit blocked/,
    )
    expect(
      checkHook(shell('git commit', { ...session, session_id: 'different-session' }), state),
    ).toMatch(/Commit blocked/)

    for (const text of [
      'Commit now',
      'Commit (COMMIT)',
      'Commit (commit) later',
      '(commit)',
      '> Commit (commit)',
      '```sh\ncommit (commit)',
      'Example `commit (commit)`',
    ]) {
      checkHook(prompt(text), state)
      expect(checkHook(shell('git commit'), state), text).toMatch(/Commit blocked/)
    }
  })

  it('requires the same approval for GitHub tools that create a commit', () => {
    const github = {
      ...shell(''),
      tool_name: 'mcp__codex_apps__github_update_file',
      tool_input: {},
    }
    expect(checkHook(github, state)).toMatch(/Commit blocked/)
    checkHook(prompt('Commit the approved change (commit)'), state)
    expect(checkHook(github, state)).toBeNull()
    expect(checkHook({ ...github, turn_id: 'later-turn' }, state)).toMatch(/Commit blocked/)
  })

  it('emits a JSON denial that survives the shell wrapper', () => {
    const entrypoint = fileURLToPath(new URL('../.codex/hooks/commit-gate.mjs', import.meta.url))
    const result = spawnSync(process.execPath, [entrypoint], {
      input: JSON.stringify(
        shell('git commit --dry-run', { ...session, session_id: randomUUID() }),
      ),
      encoding: 'utf8',
    })

    expect(result.status).toBe(0)
    expect(JSON.parse(result.stdout)).toEqual({
      decision: 'block',
      reason: expect.stringContaining('Commit blocked'),
    })
  })
})
