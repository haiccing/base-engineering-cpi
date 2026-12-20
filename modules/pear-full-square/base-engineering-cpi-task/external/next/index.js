// next: cpi/task/next, a layer's next line, reading only (README.md beside
// it): its list and log walked, every entry placed, the next line not yet
// logged said from them all.
import { existsSync } from 'bare-fs'
import { join } from 'bare-path'
import { readLayerOver, LIST, nextIn } from 'base-engineering-cpi'

export async function next (exec, { flags = {} } = {}) {
  const at = typeof flags.at === 'string' ? flags.at : '.'
  if (!existsSync(join(at, LIST))) throw new Error(`${at}: not a task's layer, no ${LIST}`)
  const read = await exec.step('read', r => `The list read, ${r.list.length} lines; the log, ${r.events.length} entries.`, () => readLayerOver(at))
  const n = nextIn(read, 'cpi/task/route')
  exec.log('info', 'said', n.said)
  return { message: n.said, attachments: [{ name: 'next', type: 'line', value: n.value }] }
}
