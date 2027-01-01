// measure: cpi/task/measure, a task's steps measured from its layer's logs,
// reading only (README.md beside it): its list and step log walked, its tool
// log (headline.jsonl, and detail.jsonl for a run's ms, action.js's) read;
// per step the time spent, the time waited, the tool runs and the failures;
// every entry counted for the line the walk places it on, one whose label is
// no line, and a note, for the step under way (measureOf).
import { readFileSync, existsSync } from 'bare-fs'
import { join } from 'bare-path'
import { readLayerOver, LIST, TOOL_LOG, TOOL_DETAIL, parseToolLog, parseDetail, runsOf, measureOf } from 'base-engineering-cpi'

// A file's entries, none where it is not there.
const entriesIn = (file, parse) => existsSync(file) ? parse(readFileSync(file, 'utf8'), file) : []

const minutes = ms => `${Math.round(ms / 60000)} min`

export async function measure (exec, { flags = {} } = {}) {
  const at = typeof flags.at === 'string' ? flags.at : '.'
  if (!existsSync(join(at, LIST))) throw new Error(`${at}: not a task's layer, no ${LIST}`)
  const { list, events } = await exec.step('read', r => `The list read, ${r.list.length} lines; the log, ${r.events.length} entries.`, () => readLayerOver(at))
  const file = join(at, TOOL_LOG)
  const there = existsSync(file)
  const runs = await exec.step('runs', r => there ? `The tool log read, ${r.length} runs.` : `No ${TOOL_LOG}: no tool runs.`, () => runsOf(entriesIn(file, parseToolLog), entriesIn(join(at, TOOL_DETAIL), parseDetail)))
  const m = measureOf(list, events, runs)
  const t = m.total
  // a step the runs name that the list does not have, said
  const unlisted = m.steps.filter(s => !list.some(l => l.label === s.step)).map(s => s.step)
  const said = [
    `Measured: ${m.steps.length} steps, ${minutes(t.timeMs)} worked and ${minutes(t.waitMs)} waited (${t.from ?? 'no entry'} to ${t.to ?? 'no entry'}); ${t.runs} tool runs, ${t.runsMs} ms, ${t.runsNotOk} not ok; ${t.failed} failed entries.`,
    there ? `With no step (step null): ${m.between.runs} runs, ${m.between.runsMs} ms, ${m.between.runsNotOk} not ok.` : `No ${TOOL_LOG} in the layer: no tool runs recorded; each step's time its span only.`,
    ...(unlisted.length ? [`Steps the list does not have: ${unlisted.join(', ')}.`] : [])
  ].join(' ')
  exec.log('info', 'measured', said)
  return { message: said, attachments: [{ name: 'measure', type: 'measure', value: { ...m, toolLog: there } }] }
}
