// check: cpi/task/check, the format and the report (README.md beside it):
// the list's lines, the log's entries, each entry's shape checked itself; a
// line or an entry not of its format thrown, named. Then the report, the
// list and the log walked (base-engineering-cpi's report, with the tool
// log, log.jsonl, where it is there): each case it detects a line,
// refusing nothing, writing nothing; the list's validity the task
// leader's.
//   toolLog(at)    the layer's tool log, its entries (parseToolLog); none
//                  without log.jsonl; one not of its shape thrown, named
//   reported(cases)  the report said: `Report: no case.`, or `Report: <n>
//                  cases:` and a case a line, its said; cpi/task/commit's
//                  too
import { readFileSync, existsSync } from 'bare-fs'
import { join } from 'bare-path'
import { parseLine, listLines, parseList, parseEntries, checkEvent, routeOf, report, parseToolLog, LIST, LOG, TOOL_LOG } from 'base-engineering-cpi'

// Each line's problems, every one: its format, the route it carries.
function problemsOf (text) {
  const out = []
  // a line not well formed its problem, the others still read
  const lines = listLines(text).map((l, k) => {
    try { return parseLine(l, k + 1) } catch (err) { out.push(err.message); return null }
  })
  for (const line of lines) {
    if (!line) continue
    try { routeOf(line) } catch (err) { out.push(`line ${line.position}: ${err.message}`) }
  }
  return out
}

// The log's entries, each its shape checked here, its job (the reads
// cpi/task's handlers share not checking again): one not, thrown, named by
// its line.
function shapeOf (log, name) {
  return parseEntries(log, name).map((e, k) => {
    try { return checkEvent(e) } catch (err) { throw new Error(`${name}:${k + 1}: ${err.message}`, { cause: err }) }
  })
}

export const toolLog = at => existsSync(join(at, TOOL_LOG)) ? parseToolLog(readFileSync(join(at, TOOL_LOG), 'utf8'), join(at, TOOL_LOG)) : []

export const reported = cases => cases.length
  ? [`Report: ${cases.length} ${cases.length === 1 ? 'case' : 'cases'}:`, ...cases.map(c => c.said)].join('\n')
  : 'Report: no case.'

export async function check (exec, { flags = {} } = {}) {
  const at = typeof flags.at === 'string' ? flags.at : '.'
  if (!existsSync(join(at, LIST))) throw new Error(`${at}: not a task's layer, no ${LIST}`)
  const text = readFileSync(join(at, LIST), 'utf8')
  const problems = await exec.step('format', p => `The format: ${p.length ? `${p.length} problems` : 'every line well formed'}.`, () => problemsOf(text))
  if (problems.length) throw new Error([`Not well formed: ${LIST}, ${problems.length} ${problems.length === 1 ? 'problem' : 'problems'}.`, ...problems].join('\n'))
  const log = existsSync(join(at, LOG)) ? readFileSync(join(at, LOG), 'utf8') : ''
  const events = await exec.step('log', e => `The log's entries, ${e.length}, each of its shape.`, () => shapeOf(log, join(at, LOG)))
  const cases = await exec.step('report', c => `The report: ${c.length} ${c.length === 1 ? 'case' : 'cases'}.`, () => report(parseList(text), events, { tool: toolLog(at) }))
  const said = [`Well formed: ${LIST}, ${listLines(text).length} lines; ${LOG}, ${events.length} ${events.length === 1 ? 'entry' : 'entries'}.`, reported(cases)].join('\n')
  exec.log('info', 'checked', said)
  return { message: said, attachments: [{ name: 'report', type: 'report', value: cases }] }
}
