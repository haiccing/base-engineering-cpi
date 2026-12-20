// commit: cpi/task/commit [<note>], a commit line, from the layer's root
// (README.md beside it). The list and the log walked, every entry placed,
// nothing judged, nothing refused: the next line a commit line, its own
// done appended to the step log (lib/steps.js's append, the shared append;
// no other action requested), the lines it closes whatever they hold, its
// note the one given, else the last closed line's ending entry's; the
// position a commit line done, run again without a note, nothing appended;
// else nothing appended. Its done's note the commit's note, empty without
// one (the message never stored as a note, a rerun saying it again). Its message `Step <labels>: <note>`, the lines
// closed; without a note `Step <labels>`; closing nothing, the note given,
// else `In <label>: what is new`, the position's label (with no position
// yet, the task's). Then what is new committed, a library call
// (lib/run.js's commitAll), and pushed to origin's branch (pushTo); a
// refused push stopped, nothing forced, nothing merged. The report for the
// lines it closes (base-engineering-cpi's report, check's reported)
// printed, nothing of it written into the log. No info-only check here:
// cpi/task/push's. --dry-run: the walk and the report, nothing appended,
// committed or pushed.
import { join } from 'bare-path'
import { readLayerOver, isCommit, closedBy, closing, named, inLayer, git, commitAll, pushTo, append, report, LOG } from 'base-engineering-cpi'
import { toolLog, reported } from '../check/index.js'

const USAGE = 'cpi/task/commit ["<note>"]'

// What the walk says the commit is: the lines it closes (null, none, not a
// commit line), its note (null, none), whether the commit line's done is
// appended (logged).
function commitOf (list, w, given) {
  const ending = w.index >= 0 ? w.ended.get(w.index) : null
  // the position a commit line done, run again: nothing appended
  if (given === null && w.position && isCommit(w.position) && ending?.event === 'done') return { closed: closedBy(list, w.index), note: ending.note || null, logged: false }
  const c = closing(list, w)
  if (!c) return { closed: null, note: given, logged: false }
  return { closed: c.closed, note: given ?? (c.ending?.note || null), logged: true }
}

// Its message: the lines closed, each once, in order, with its note; none
// closed, the note, else what is new in the position's label, the task's
// with no position.
function messageOf (w, closed, note) {
  const labels = closed ? [...new Set(closed.map(named))] : []
  if (labels.length) return { labels, message: note ? `Step ${labels.join(', ')}: ${note}` : `Step ${labels.join(', ')}` }
  const label = w.position ? named(w.position) : git('symbolic-ref', '--short', 'HEAD').replace(/^task\//, '')
  return { labels: closed ? labels : null, message: note ?? `In ${label}: what is new` }
}

export async function commit (exec, { args = [], flags = {} } = {}) {
  const given = args[0] === undefined ? null : args[0].trim()
  if (args.length > 1 || given === '') throw new Error(`${USAGE}: ${args.length > 1 ? `${args.length} arguments, one note at most` : 'an empty note'}`)
  const unknown = Object.keys(flags).filter(k => k !== 'dry-run')
  if (unknown.length) throw new Error(`${unknown.map(k => `--${k}`).join(', ')}: not a flag of cpi/task/commit; ${USAGE}`)
  const dryRun = flags['dry-run'] === true
  inLayer('.')
  const { list, events, w } = await exec.step('read', r => `The list read, ${r.list.length} lines; the log, ${r.events.length} entries.`, () => readLayerOver('.'))
  const { closed, note, logged } = commitOf(list, w, given)
  const { labels, message } = messageOf(w, closed, note)
  const cases = await exec.step('report', c => `The report for the lines it closes: ${c.length} ${c.length === 1 ? 'case' : 'cases'}.`, () => report(list, events, { tool: toolLog('.'), lines: closed ?? [] }))
  const printed = reported(cases)
  const branch = git('symbolic-ref', '--short', 'HEAD')
  if (dryRun) {
    const said = `Dry run: ${message}${logged ? ', its done would be appended' : ''}; what is new would be committed and pushed to origin's ${branch}; nothing written.`
    exec.log('info', 'dryRun', said)
    return { message: `${said}\n${printed}`, attachments: [{ name: 'commit', type: 'commit', value: { closes: labels, committed: false, head: git('rev-parse', 'HEAD') } }, { name: 'report', type: 'report', value: cases }] }
  }
  if (logged) await exec.step('done', `${LOG}: done commit, appended.`, () => append(join('.', LOG), { event: 'done', step: 'commit', by: 'task-leader', note: note ?? '' }))
  const made = await exec.step('commit', c => c ? `Committed, ${c}.` : 'Nothing new to commit.', () => commitAll('.', message))
  await exec.step('push', `Pushed to origin's ${branch}.`, () => pushTo('.', branch))
  const value = { closes: labels, committed: Boolean(made), head: git('rev-parse', 'HEAD') }
  const said = `${made ? `Committed: ${message} (${made})` : 'Nothing new to commit'}${logged ? ', its done logged' : ''}; pushed to origin's ${branch}.`
  // the report printed, not logged
  exec.log('info', 'committed', said)
  return { message: `${said}\n${printed}`, attachments: [{ name: 'commit', type: 'commit', value }, { name: 'report', type: 'report', value: cases }] }
}
