import { expect, test } from 'claude-code/testing'

type Row = { role: 'user' | 'assistant'; text: string; toolUses: [] }

const restart: Row = { role: 'user', text: '<command-name>/restart</command-name>', toolUses: [] }
const summary: Row = { role: 'user', text: 'This session is being continued from...', toolUses: [] }
const reply: Row = { role: 'assistant', text: 'hi', toolUses: [] }

const cases: [string, Row[], boolean, string][] = [
  ['a new session is asked for a title', [], false, 'no chosen title yet'],
  ['a slash command alone does not make a session old', [restart], false, 'no chosen title yet'],
  ['an older session is asked only on a topic change', [reply], false, 'clearly different topic'],
  ['a compacted session counts as older', [summary], false, 'clearly different topic'],
  ['a title set by hand is left alone', [reply], true, ''],
]

for (const [name, rows, isHandNamed, expected] of cases) {
  test(name, async ($, on) => {
    let note = ''
    on('session.id', () => ({ value: 'test-session' }))
    on('session.messages', () => ({ value: rows }))
    on('store.get', () => ({ value: isHandNamed || undefined }))
    on('prompt.submit', (_, e) => {
      note = (e.context ?? []).join()
      return { text: e.text }
    })
    await $.prompt.submit({ text: 'hello', wait: false, origin: { kind: 'composer' } })
    if (expected) expect(note).toContain(expected)
    else expect(note).toEqual('')
  })
}

for (const [kind, stored] of [['composer', 1], ['plugin', 0]] as const) {
  test(`/rename from ${kind} marks the title as set by hand: ${stored}`, async ($, on) => {
    const keys: string[] = []
    on('session.id', () => ({ value: 'test-session' }))
    on('store.set', (_, e) => {
      keys.push(e.key)
      return { value: undefined }
    })
    on('command.run', () => ({ text: 'ok' }))
    const origin = kind === 'plugin' ? { kind, name: 'homegrown' } : { kind }
    await $.command.run({ command: 'rename', args: 'A title', origin } as never)
    expect(keys.length).toEqual(stored)
  })
}
