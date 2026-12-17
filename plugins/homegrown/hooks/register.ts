import type { Register } from 'claude-code'

const HOW =
  'invoke the homegrown:rename-session skill once during this turn, after the work and before your final reply. ' +
  'Then reply to the user as usual, without mentioning the rename.'

const NEW_SESSION_NOTE =
  'Note from the homegrown mod, which the user set up: this session has no chosen title yet, so ' + HOW

const TOPIC_NOTE =
  'Note from the homegrown mod, which the user set up: only if this message moves the session to a clearly different topic ' +
  'that its title does not cover, ' + HOW + ' A follow-up or a side question is not a new topic. Otherwise ignore this note.'

const handNamedKey = (id: string) => `hand-named:${id}`

// Gives Claude a tool that renames this session by running /rename, and asks
// Claude to use it when a session starts and when its topic changes.
export const register: Register = (on) => {
  on('session.start', async ($, e, next) => {
    await $.tool.register({
      name: 'rename_session',
      description:
        'Rename the current session. The new title applies as soon as this reply ends. Use only when no other tool can rename the session.',
      inputSchema: {
        type: 'object',
        properties: { title: { type: 'string', description: 'The new session title' } },
        required: ['title'],
      },
    })
    return next(e)
  })

  let pendingTitle = ''

  on('tool.call', { tool: 'mcp__homegrown__rename_session' }, ($, e) => {
    const title = String((e as { title?: unknown }).title ?? '').replace(/\s+/g, ' ').trim()
    if (!title) return { result: 'No title given. Nothing was renamed.' }
    pendingTitle = title
    return { result: `Queued: the session will be renamed to "${title}" when this reply ends.` }
  })

  // Leave a title the user typed alone, also after a resume.
  on('command.run', { command: 'rename' }, async ($, e, next) => {
    const isByHand = e.origin.kind === 'composer' || e.origin.kind === 'bridge'
    if (isByHand && e.args.trim()) await $.store.set(handNamedKey(await $.session.id()), true)
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    const isTyped = e.origin.kind === 'composer' || e.origin.kind === 'bridge'
    if (!isTyped || e.command || e.isMeta || e.turnId) return next(e)
    if (await $.store.get(handNamedKey(await $.session.id()))) return next(e)

    // An older session has replies, or the summary a compaction left.
    const rows = await $.session.messages()
    const isOld = rows.some(
      (row) => row.role === 'assistant' || row.text.startsWith('This session is being continued'),
    )
    return next({ ...e, context: [...(e.context ?? []), isOld ? TOPIC_NOTE : NEW_SESSION_NOTE] })
  })

  // Claude Code refuses to run a command mid-turn, so wait for the turn to end.
  on('turn.complete', ($, e, next) => {
    if (e.agentId !== undefined) return next(e)
    const title = pendingTitle
    pendingTitle = ''
    if (title) {
      $.command.run({ command: 'rename', args: title }).catch((error) => {
        $.ui.toast('Rename failed: ' + String(error))
      })
    }
    return next(e)
  })
}
