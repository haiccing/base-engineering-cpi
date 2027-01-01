// lib/measure.js: a stand-in layer's list (lines of the template's,
// stand-in.js), step log and tool log (headline.jsonl's and detail.jsonl's
// entries, action.js's, linked by guid, a headline's step a label) measured
// per step, by its label, its pointer aside, its group its number's first
// part: the time spent and the time waited from the step log's times, the
// tool runs (count, ms) from their answered headlines, the ms their
// details', the failures (failed entries, runs not ok); a step with no runs;
// the runs with no step (step null) apart; a run cut short carrying nothing
// into the next; a note's time the step under way's; an entry of either file
// not of its shape refused. Removed after.
import test, { hook } from 'brittle'
import { readFileSync, rmSync } from 'bare-fs'
import { join } from 'bare-path'
import { checkHeadline, checkDetail, parseToolLog, parseDetail, runsOf, measureOf, parseList } from '../../index.js'
import { layer, page, logText, standInExec, COPY } from '../stand-in.js'

const line = label => COPY.find(l => l.includes(`] ${label}: `))
const LINES = [
  line('plan'),
  COPY[2],
  line('baseline'),
  '- [A cloud] evaluate baseline: baseline\'s failure; resume, route or halt (the task leader)',
  line('baseline'),
  line('module'),
  COPY[9]
]
// The step log: plan at 10:00, its commit 10:05, baseline failed 10:20, its
// evaluation 10:22 (route: baseline again), baseline done 10:30, module done
// 11:30 and signed off 11:40, its commit 11:45.
const T = m => new Date(Date.parse('2026-12-10T10:00:00.000Z') + m * 60000).toISOString()
const EVENTS = [
  { time: T(0), event: 'done', step: 'plan', by: 'task-leader', note: 'plan done' },
  { time: T(5), event: 'done', step: 'commit', by: 'task-leader', note: 'committed', signedOff: false },
  { time: T(20), event: 'failed', step: 'baseline', by: 'task-leader', note: 'its tests failed' },
  { time: T(22), event: 'done', step: 'evaluate baseline', by: 'task-leader', outcome: 'route', note: 'route: baseline again' },
  { time: T(30), event: 'done', step: 'baseline', by: 'task-leader', note: 'baseline done' },
  { time: T(90), event: 'done', step: 'module', by: 'implementer', note: 'module done' },
  { time: T(100), event: 'signed-off', step: 'module', by: 'reviewer', note: 'signed off' },
  { time: T(105), event: 'done', step: 'commit', by: 'task-leader', note: 'committed', signedOff: true }
]
// The tool log, as action.js writes it, a guid linking an entry's headline
// and detail: a run's entries, a step's with its ms, then its one answered
// entry, its outcome on its headline, its ms the run's own time.
let guids = 0
const entry = (m, step, action, event, { ms, outcome } = {}) => {
  const added = { guid: `g-${++guids}`, time: T(m) }
  return {
    headline: { action, event, level: 'info', step, ...(outcome ? { outcome } : {}), ...added },
    detail: { line: `${action} ${event}`, ...(ms === undefined ? {} : { ms }), ...added }
  }
}
const answered = (m, step, action, outcome, ms) => entry(m, step, action, 'answered', { ms, outcome })
const RUNS = [
  entry(1, null, 'cpi/next', 'said'),
  answered(1, null, 'cpi/next', 'ok', 40),
  entry(10, 'baseline', 'bundle/test', 'full', { ms: 4000 }),
  entry(10, 'baseline', 'bundle/test', 'compare', { ms: 500 }),
  answered(10, 'baseline', 'bundle/test', 'not ok', 5000),
  entry(25, 'baseline', 'bundle/test', 'full', { ms: 3000 }),
  answered(25, 'baseline', 'bundle/test', 'ok', 3200),
  answered(26, 'baseline', 'bundle/nope', 'refused', 30),
  entry(60, 'module', 'cpi/check', 'walk', { ms: 12 }),
  answered(60, 'module', 'cpi/check', 'ok', 50),
  answered(95, null, 'cpi/next', 'not ok', 60)
]
const headlines = entries => entries.map(e => e.headline)
const details = entries => entries.map(e => e.detail)
const runsIn = entries => runsOf(headlines(entries), details(entries))

const dirs = []

test('runs: a run its answered headline, its action, its outcome, its ms its detail\'s by guid, 0 with none; a step null kept', (t) => {
  // the details in another order: joined by guid, not by place
  const runs = runsOf(headlines(RUNS), details(RUNS).reverse())
  t.alike(runs.map(r => [r.step, r.action, r.outcome, r.ok, r.ms]), [
    [null, 'cpi/next', 'ok', true, 40],
    ['baseline', 'bundle/test', 'not ok', false, 5000],
    ['baseline', 'bundle/test', 'ok', true, 3200],
    ['baseline', 'bundle/nope', 'refused', false, 30],
    ['module', 'cpi/check', 'ok', true, 50],
    [null, 'cpi/next', 'not ok', false, 60]
  ], 'six answered headlines, six runs; the step entries\' ms not read')
  t.alike(runsOf(headlines(RUNS), details(RUNS).slice(0, 2)).map(r => r.ms), [40, 0, 0, 0, 0, 0], 'no detail of its guid: 0')
  t.alike(runsIn([answered(1, 'baseline', 'bundle/test', 'ok')]).map(r => r.ms), [0], 'a detail without ms: 0')
  t.alike(runsIn([entry(1, 'baseline', 'bundle/test', 'full', { ms: 99 }), entry(1, 'baseline', 'bundle/test', 'answered')]), [], 'no closing entry, its outcome on it: no run')
})

test('runs: a run cut short on one step carries nothing into the next run of its action, on another step', (t) => {
  const runs = runsIn([
    entry(1, 'baseline', 'bundle/test', 'full', { ms: 9000 }),
    entry(50, 'module', 'bundle/test', 'full', { ms: 700 }),
    answered(50, 'module', 'bundle/test', 'ok', 800)
  ])
  t.alike(runs.map(r => [r.step, r.ms]), [['module', 800]], 'one run, module\'s, its own ms; baseline\'s cut-short entries in none')
  const m = measureOf(parseList(page(LINES)), EVENTS, runs)
  t.alike([m.steps.find(s => s.step === 'baseline').runsMs, m.steps.find(s => s.step === 'module').runsMs], [0, 800])
})

test('measure: per step its time from the step log, its runs, its failures; a step with no runs; the runs between steps apart', (t) => {
  const m = measureOf(parseList(page(LINES)), EVENTS, runsIn(RUNS))
  t.alike(m.steps.map(s => s.step), ['plan', 'commit', 'baseline', 'evaluate', 'module'], 'the list\'s order, a step by its first line, by its label, its pointer aside')
  const of = step => m.steps.find(s => s.step === step)
  t.alike(of('plan'), { step: 'plan', group: '4', directive: 'C', timeMs: 0, waitMs: 0, runs: 0, runsMs: 0, failed: 0, runsNotOk: 0 }, 'the log\'s first entry: no time before it; no runs')
  t.alike(of('commit'), { step: 'commit', group: null, directive: 'A', timeMs: 10 * 60000, waitMs: 0, runs: 0, runsMs: 0, failed: 0, runsNotOk: 0 }, 'the commit lines, one step: no runs, their spans only, 5 and 5 min; unnumbered, no group')
  t.alike(of('baseline'), { step: 'baseline', group: '8', directive: 'A', timeMs: 23 * 60000, waitMs: 0, runs: 3, runsMs: 8230, failed: 1, runsNotOk: 2 }, 'its two lines, its failed and its done: 15 and 8 min; three runs, one not ok and one refused')
  t.alike(of('evaluate'), { step: 'evaluate', group: null, directive: 'A', timeMs: 2 * 60000, waitMs: 0, runs: 0, runsMs: 0, failed: 0, runsNotOk: 0 }, 'the failure\'s evaluation, a step of its own, by its label, its pointer aside')
  t.alike(of('module'), { step: 'module', group: '9', directive: 'C', timeMs: 70 * 60000, waitMs: 0, runs: 1, runsMs: 50, failed: 0, runsNotOk: 0 }, 'done then signed off: 60 and 10 min; a plan\'s item, 9.1, under 9')
  t.alike(m.between, { runs: 2, runsMs: 100, runsNotOk: 1 }, 'the dispatcher\'s runs, step null, in no step')
  t.alike(m.total, { from: T(0), to: T(105), timeMs: 105 * 60000, waitMs: 0, runs: 6, runsMs: 8380, failed: 1, runsNotOk: 3 })
})

test('measure: a step carrying runs but not yet logged, after the logged ones in the list\'s order; one the list does not have, last', (t) => {
  const m = measureOf(parseList(page(LINES)), EVENTS.slice(0, 2), [{ step: 'module', ok: true, ms: 3 }, { step: 'nowhere', ok: false, ms: 1 }])
  t.alike(m.steps.map(s => [s.step, s.timeMs, s.runs, s.runsNotOk]), [['plan', 0, 0, 0], ['commit', 300000, 0, 0], ['module', 0, 1, 0], ['nowhere', 0, 1, 1]], 'the time only at a logged entry')
  t.alike([m.steps.at(-1).group, m.steps.at(-1).directive], [null, null], 'not in the list: no group, no directive')
  t.alike(measureOf(parseList(page(LINES)), [], []).total, { from: null, to: null, timeMs: 0, waitMs: 0, runs: 0, runsMs: 0, failed: 0, runsNotOk: 0 }, 'an empty log')
})

test('measure: an entry counted for the line it is placed on, a late one above included; one whose label is no line for the step under way', (t) => {
  const events = [
    ...EVENTS.slice(0, 6),
    { time: T(95), event: 'signed-off', step: 'implementer', by: 'task-leader', with: 'collaborator', note: 'the profile signed off' },
    { time: T(97), event: 'done', step: 'plan', by: 'task-leader', note: 'plan fixed, late' },
    ...EVENTS.slice(6)
  ]
  const m = measureOf(parseList(page(LINES)), events, [])
  t.alike(m.steps.map(s => s.step), ['plan', 'commit', 'baseline', 'evaluate', 'module'], 'no step for the label that is no line')
  const of = step => m.steps.find(s => s.step === step)
  t.is(of('module').timeMs, (60 + 5 + 3) * 60000, 'done 60 min, the profile\'s sign-off 5 min, the step under way\'s, module; signed off 3 min')
  t.is(of('plan').timeMs, 2 * 60000, 'the late plan entry, 2 min, on plan, placed above')
})

test('measure: a wait inside a step, its time in waitMs, not in timeMs, the entry after it another step\'s; the total, its work and its waits together the span', (t) => {
  const events = [
    EVENTS[0],
    { time: T(5), event: 'done', step: 'commit', by: 'task-leader', note: 'committed' },
    { time: T(8), event: 'waiting', step: 'baseline', by: 'task-leader', note: 'which of the two' },
    { time: T(68), event: 'note', step: 'decision', by: 'task-leader', note: 'the first' },
    { time: T(70), event: 'waiting', step: 'baseline', by: 'task-leader', note: 'and this' },
    { time: T(80), event: 'done', step: 'module', by: 'implementer', note: 'module done' },
    { time: T(81), event: 'signed-off', step: 'module', by: 'reviewer', note: 'signed off' }
  ]
  const m = measureOf(parseList(page(LINES)), events, [])
  const min = step => { const s = m.steps.find(x => x.step === step); return [s.timeMs / 60000, s.waitMs / 60000] }
  t.alike(min('baseline'), [3 + 2, 60 + 10], 'its work to each question, its waits after them, the second ended by module\'s done')
  t.alike(min('module'), [1, 0], 'the wait before its done not its own')
  t.alike([m.total.timeMs / 60000, m.total.waitMs / 60000], [11, 70])
  t.is(m.total.timeMs + m.total.waitMs, Date.parse(m.total.to) - Date.parse(m.total.from), 'the two together the span')
})

test('measure: a note with a line\'s label, its time the step under way\'s', (t) => {
  const events = [...EVENTS.slice(0, 2), { time: T(9), event: 'note', step: 'plan', by: 'task-leader', note: 'worth knowing of plan' }, { time: T(12), event: 'note', step: 'override', by: 'task-leader', note: 'any word' }]
  const m = measureOf(parseList(page(LINES)), events, [])
  t.alike(m.steps.map(s => [s.step, s.timeMs / 60000]), [['plan', 0], ['commit', 5], ['baseline', 7]], 'baseline\'s, under way; no step for its word')
})

test('the tool log: each entry of its shape in both files, a bad one refused, named by its line', (t) => {
  t.alike(parseToolLog(logText(headlines(RUNS))), headlines(RUNS), 'the headlines')
  t.alike(parseDetail(logText(details(RUNS))), details(RUNS), 'the details')
  t.alike([parseToolLog(''), parseDetail('')], [[], []])
  const { headline, detail } = RUNS[4]
  t.ok(checkHeadline({ ...headline, action: null }), 'action null, a refusal naming no target')
  const { guid, ...unlinked } = headline
  for (const [bad, why] of [
    [{ ...headline, step: 8 }, 'step a number'],
    [{ ...headline, step: '9.1' }, 'step a number, not a label'],
    [{ ...headline, step: 'Baseline' }, 'step not a label'],
    [{ ...headline, level: 'loud' }, 'an unknown level'],
    [{ ...headline, outcome: 'fine' }, 'an unknown outcome'],
    [{ ...headline, action: 1 }, 'action a number'],
    [{ ...headline, line: 'x' }, 'a field not of the shape'],
    [{ ...headline, time: 'today' }, 'time not ISO'],
    [unlinked, 'no guid']
  ]) t.exception(() => checkHeadline(bad), /not a headline entry/, why)
  for (const [bad, why] of [
    [{ ...detail, ms: -1 }, 'ms below 0'],
    [{ ...detail, line: null }, 'line not a string'],
    [{ ...detail, step: 'plan' }, 'a field not of the shape'],
    [{ ...detail, guid: '' }, 'guid empty']
  ]) t.exception(() => checkDetail(bad), /not a detail entry/, why)
  t.exception(() => parseToolLog(logText(headlines(RUNS)) + '{"time":1}\n'), /headline\.jsonl:12: not a headline entry/, 'named by its line')
  t.exception(() => parseDetail(logText(details(RUNS)) + 'not json\n'), /detail\.jsonl:12: /, 'named by its line')
  t.exception(() => parseToolLog('{}'), /last line unended/)
})
