// next: cpi/plan/next, CPI's main, reading only (README.md beside it): the
// pages read through the one validator; the tasks in progress and their next
// line, each from its layer's remote branch as fetched, said from every
// entry placed; none, the backlog's first.
import { existsSync } from 'bare-fs'
import { join } from 'bare-path'
import { readPages, taskOver, BACKLOG, WIP } from 'base-engineering-cpi'

export async function next (exec, { flags = {} } = {}) {
  const at = typeof flags.at === 'string' ? flags.at : '.'
  if (!existsSync(join(at, WIP))) throw new Error(`${at}: not CPI's main, no ${WIP}`)
  const { items } = await exec.step('read', `${BACKLOG} and ${WIP} read, valid.`, () => readPages(at))
  const labels = items.wip.filter(i => !i.beneath).map(i => i.label)
  if (!labels.length) {
    const first = await exec.step('backlog', f => f ? `The backlog's first, ${f.label}.` : 'The backlog empty.', () => items.backlog[0] ? { label: items.backlog[0].label, text: items.backlog[0].text } : null)
    const said = first ? `Nothing in progress; the backlog's first: ${first.label}: ${first.text}` : 'Nothing in progress, the backlog empty.'
    exec.log('info', 'said', said)
    return { message: said, attachments: [{ name: 'backlog', type: 'line', value: first }] }
  }
  // each task's next line, a task's: its route action cpi/task/route
  const tasks = []
  for (const label of labels) tasks.push(await exec.step('task', t => `${label}: ${t.problem ? `not read, ${t.problem}` : 'its next line read'}.`, () => taskOver(at, label, 'cpi/task/route')))
  const said = [`In progress: ${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}.`, ...tasks.map(t => `${t.label}: ${t.said ?? `not read, ${t.problem}`}`)].join('\n')
  exec.log('info', 'said', said.split('\n')[0])
  return { message: said, attachments: [{ name: 'tasks', type: 'tasks', value: tasks }] }
}
