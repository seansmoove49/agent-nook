import type { Register } from 'claude-code'

// Gives Claude a tool that renames this session by running /rename.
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

  // Claude Code refuses to run a command mid-turn, so wait for the turn to end.
  on('turn.complete', ($, e, next) => {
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
