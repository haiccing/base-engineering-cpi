// A task's steps measured, from its layer's logs while the layer is there
// (lib/README.md): per step, the time spent and the time waited,
// from the step log's times (steps.jsonl); its tool runs, from the tool log
// (headline.jsonl and detail.jsonl, action.js's), their count and ms; its
// failures, the step log's failed entries and the runs not ok. Only
// action.js writes the tool log: a step run by another script has no runs
// here, its time only its span. A failure throws, the why its message.
//   checkHeadline(entry)  a headline.jsonl entry, as it is; throws unless of
//                        its shape: { action, event, level, step, guid, time
//                        }, outcome beside them on a run's closing entry,
//                        one of OUTCOMES; action the action run, or null;
//                        level one of LEVELS; step a line's label with its
//                        pointer where it has one (the step log's step), or
//                        null
//   checkDetail(entry)   a detail.jsonl entry, as it is; throws unless of its
//                        shape: { line, guid, time }, ms beside them on a
//                        step's and on a run's closing entry; its guid its
//                        headline's
//   parseToolLog(text, name = 'headline.jsonl') -> [headline, ...], each
//                        checked; [] for an empty text
//   parseDetail(text, name = 'detail.jsonl') -> [detail, ...], the same
//   runsOf(headlines, details) -> the tool runs: [{ step, action, outcome,
//                        ok, ms, time }, ...], a run its one answered
//                        headline (the boundary's, written whatever the level
//                        kept, its outcome on it): its action, its outcome,
//                        ok, not ok or refused, and its ms, the run's own
//                        time, from action.js's start to its answer, its
//                        detail's by guid, 0 with none; the other entries
//                        not read, a run cut short, no answered headline, no
//                        run; step null for a run with no step
//                        (cpi/task/next, the dispatcher's, run between steps,
//                        and action.js's own refusals before a step was
//                        taken); ok the outcome ok, a refusal not
//   measureOf(list, events, runs) -> { steps, between, total }: steps an
//                        entry for every step logged (steps.jsonl) or
//                        carrying a run, in the list's order (one the list
//                        does not have after, as given), an entry counted
//                        for the line the walk places it on (walk's
//                        placed), one whose label is no line, and a note,
//                        for the step under way, one not placed (the
//                        researcher's run, or no step under way yet) for its
//                        own label: { step, group, directive, timeMs,
//                        waitMs, runs, runsMs, failed, runsNotOk }, step the
//                        line's label, its pointer aside (an evaluation's
//                        evaluate, a commit line's commit), group its first
//                        line's number's first part where it has one (a
//                        plan's item, 9.<m>, under 9), else null, timeMs the
//                        time from the entry before each of its entries to
//                        that entry, summed (its first entry's from the one
//                        before it, the log's first none), but for the time
//                        from a waiting to the entry after it, waitMs of the
//                        step the waiting is counted for; failed its failed
//                        entries, runsNotOk its runs not ok; between the
//                        runs with no step (step null), { runs, runsMs,
//                        runsNotOk }; total over the log, { from, to,
//                        timeMs, waitMs, runs, runsMs, failed, runsNotOk },
//                        its timeMs the work and its waitMs the waits, the
//                        two the span
import { STEP, walk } from './steps.js'

const LEVELS = ['error', 'warn', 'info', 'verbose', 'debug']
// A run's outcomes, its closing headline's.
const OUTCOMES = ['ok', 'not ok', 'refused']
const ANSWERED = 'answered'
// Each file's fields: those every entry has, and the one it may have.
const HEADLINE = { fields: ['action', 'event', 'level', 'step', 'guid', 'time'], optional: 'outcome' }
const DETAIL = { fields: ['line', 'guid', 'time'], optional: 'ms' }
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/

// What both files' entries have: their fields, no other, and the guid and
// the time that link them; -> the refusal, for each file's own.
function checkLinked (e, name, { fields, optional }) {
  const bad = why => { throw new Error(`not a ${name} entry (${why}): ${JSON.stringify(e)}`) }
  if (!e || typeof e !== 'object' || Array.isArray(e)) bad('not an object')
  const keys = Object.keys(e)
  for (const k of fields) if (!keys.includes(k)) bad(`no ${k}`)
  for (const k of keys) if (!fields.includes(k) && k !== optional) bad(`${k} not of the shape`)
  if (typeof e.guid !== 'string' || !e.guid) bad('guid not a string')
  if (typeof e.time !== 'string' || !ISO.test(e.time) || Number.isNaN(Date.parse(e.time))) bad('time not an ISO time')
  return bad
}

export function checkHeadline (e) {
  const bad = checkLinked(e, 'headline', HEADLINE)
  if (e.action !== null && typeof e.action !== 'string') bad('action not a string, nor null')
  if (typeof e.event !== 'string') bad('event not a string')
  if (!LEVELS.includes(e.level)) bad(`level not ${LEVELS.join(', ')}`)
  if (e.step !== null && !(typeof e.step === 'string' && STEP.test(e.step))) bad('step not a label with its pointer where it has one, a string, nor null')
  if ('outcome' in e && !OUTCOMES.includes(e.outcome)) bad(`outcome not ${OUTCOMES.join(', ')}`)
  return e
}

export function checkDetail (e) {
  const bad = checkLinked(e, 'detail', DETAIL)
  if (typeof e.line !== 'string') bad('line not a string')
  if ('ms' in e && !(Number.isInteger(e.ms) && e.ms >= 0)) bad('ms not a whole number, 0 or more')
  return e
}

function parsed (text, name, check) {
  if (!text) return []
  if (!text.endsWith('\n')) throw new Error(`${name}: its last line unended`)
  return text.slice(0, -1).split('\n').map((l, k) => {
    try { return check(JSON.parse(l)) } catch (err) { throw new Error(`${name}:${k + 1}: ${err.message}`, { cause: err }) }
  })
}

export const parseToolLog = (text, name = 'headline.jsonl') => parsed(text, name, checkHeadline)
export const parseDetail = (text, name = 'detail.jsonl') => parsed(text, name, checkDetail)

export function runsOf (headlines, details = []) {
  const ms = new Map(details.map(d => [d.guid, d.ms]))
  return headlines.filter(h => h.event === ANSWERED && h.outcome).map(h => ({ step: h.step, action: h.action, outcome: h.outcome, ok: h.outcome === 'ok', ms: ms.get(h.guid) ?? 0, time: h.time }))
}

// A step by its label, its pointer aside.
const labelOf = step => step.split(' ')[0]
const blank = (step, line) => ({ step, group: line?.number?.split('.')[0] ?? null, directive: line?.directive ?? null, timeMs: 0, waitMs: 0, runs: 0, runsMs: 0, failed: 0, runsNotOk: 0 })

export function measureOf (list, events, runs = []) {
  const by = new Map()
  const entryOf = step => {
    if (!by.has(step)) by.set(step, blank(step, list.find(l => l.label === step)))
    return by.get(step)
  }
  // each entry's line, as the walk places it; one not placed, its own label
  const { placed } = walk(list, events)
  // the step whose question is waiting, the time to the next entry its wait
  let waiting = null
  for (const [k, e] of events.entries()) {
    const s = entryOf(placed[k] ? list[placed[k].index].label : labelOf(e.step))
    const since = k > 0 ? Date.parse(e.time) - Date.parse(events[k - 1].time) : 0
    if (waiting) waiting.waitMs += since
    else s.timeMs += since
    waiting = e.event === 'waiting' ? s : null
    if (e.event === 'failed') s.failed++
  }
  const between = { runs: 0, runsMs: 0, runsNotOk: 0 }
  for (const r of runs) {
    const s = r.step === null ? between : entryOf(labelOf(r.step))
    s.runs++
    s.runsMs += r.ms
    if (!r.ok) s.runsNotOk++
  }
  // the list's order, a step by its first line; one it does not have after
  const order = s => { const k = list.findIndex(l => l.label === s.step); return k < 0 ? list.length : k }
  const steps = [...by.values()].map((s, k) => ({ s, k })).sort((a, b) => order(a.s) - order(b.s) || a.k - b.k).map(({ s }) => s)
  const sum = f => steps.reduce((n, s) => n + s[f], 0) + (between[f] ?? 0)
  const from = events[0]?.time ?? null
  const to = events.at(-1)?.time ?? null
  return {
    steps,
    between,
    total: { from, to, timeMs: sum('timeMs'), waitMs: sum('waitMs'), runs: sum('runs'), runsMs: sum('runsMs'), failed: sum('failed'), runsNotOk: sum('runsNotOk') }
  }
}
