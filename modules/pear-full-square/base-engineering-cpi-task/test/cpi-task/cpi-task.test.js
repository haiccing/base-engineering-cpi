// The protocol cpi/task's handlers, through each with a stand-in exec, on
// stand-in layers, lines of a task's copy of the template
// (base-engineering-cpi's test/stand-in.js): cpi/task/next (the next line by
// its label, a failure, its note and its done to follow, a halt, an
// evaluation next, the commands it names cpi/task's), cpi/task/route (an evaluation, a route printed),
// cpi/task/check (well formed, a malformed line, the report), cpi/task/measure
// (a layer measured, its runs from headline.jsonl and detail.jsonl, a wait
// apart; every entry placed, one whose label is no line counted
// for the step under way), cpi/task/log (an entry appended, its flags,
// refused at its boundary or by append's shape check, with on any entry, no
// --signed-off; a note and a waiting, the next line unchanged; open's by the
// task creator); cpi/task/next from every entry placed, a late one above, a
// fix's done awaiting its sign-off, a route's lines reached down first; each
// but log reading only, nothing written; not a layer, thrown alike; log
// --dry-run, the entry checked, nothing appended. Removed after.
import test, { hook } from 'brittle'
import { readFileSync, rmSync } from 'bare-fs'
import { join } from 'bare-path'
import { next, route, check, measure, log } from '../../index.js'
import { layer, put, ev, point, commit, scratch, standInExec, COPY } from 'base-engineering-cpi/test/stand-in.js'

const line = label => COPY.find(l => l.includes(`] ${label}: `))
const LINES = [line('plan'), COPY[2], line('module'), COPY[9], line('push')]
const EVAL = label => `- [A cloud] evaluate ${label}: ${label}'s failure; resume, route or halt (the task leader)`
const failedLog = () => [ev('done', 'plan'), point(), ev('done', 'module', 'implementer'), ev('failed', 'module', 'task-leader', 'its tests failed')]
const outcome = (o, note = `evaluated: ${o}`) => ({ ...ev('done', 'evaluate module', 'task-leader', note), outcome: o })

const dirs = []
const stand = (lines, events = [], more = {}) => { const d = layer(lines, events, more); dirs.push(d); return d }
const files = dir => ['steps.md', 'steps.jsonl'].map(f => readFileSync(join(dir, f), 'utf8')).join('')
// A handler run on a layer: its answer, its exec, and whether the layer was
// written.
const run = async (fn, dir, action, args = [], flags = {}) => {
  const exec = standInExec()
  const before = files(dir)
  const a = await fn(exec, { protocol: 'cpi/task', action, uri: ['.'], args, flags: { at: dir, ...flags } })
  return { a, exec, unchanged: files(dir) === before }
}

test('cpi/task/next: the next line not yet logged, by its label, its action said, nothing written', async (t) => {
  const { a, exec, unchanged } = await run(next, stand(LINES, [ev('done', 'plan')]), 'next')
  t.is(a.message, 'Next: commit [A cloud]: the layer committed and pushed; its action `commit.js`.')
  t.alike([a.attachments[0].name, a.attachments[0].type, a.attachments[0].value.step], ['next', 'line', 'commit'])
  t.ok(unchanged, 'its list and its log as they were')
  t.alike(exec.entries.map(e => [e.level, e.event]), [['verbose', 'read'], ['info', 'said']], 'its read a step, what it said at info')
  t.is((await run(next, stand(LINES, [ev('done', 'plan'), point(), ev('done', 'module', 'implementer')]), 'next')).a.message, 'Awaiting: module, done, its sign-off awaited (the reviewer).', 'a sign-off awaited')
})

test('cpi/task/next: a failure, its note and its done to follow, no evaluation asked; its done logged, the next line; a halt', async (t) => {
  let r = await run(next, stand(LINES, failedLog()), 'next')
  t.is(r.a.message, 'module failed: its tests failed; its done to follow once it is resolved.')
  t.alike(r.a.attachments[0].value, { failed: 'module', note: 'its tests failed', last: { event: 'failed', step: 'module', note: 'its tests failed' } })
  r = await run(next, stand(LINES, [ev('done', 'plan'), ev('failed', 'commit', 'task-leader', 'the push refused'), ev('done', 'commit')]), 'next')
  t.is(r.a.attachments[0].value.step, 'module', 'failed, then done: the next line')
  r = await run(next, stand([...LINES.slice(0, 3), EVAL('module'), ...LINES.slice(3)], [...failedLog(), outcome('halt', 'halted')]), 'next')
  t.is(r.a.message, 'Halted at module: nothing to run; the halt lifted by a new evaluation added after it, cpi/task/route --evaluate, its outcome then resume, route or halt.')
  t.is(r.a.attachments[0].value.command, 'cpi/task/route --evaluate')
})

test('cpi/task/next: an evaluation next, its outcome to log, the route\'s command cpi/task/route', async (t) => {
  const { a } = await run(next, stand([...LINES.slice(0, 3), EVAL('module'), ...LINES.slice(3)], failedLog()), 'next')
  t.is(a.message, 'Next: evaluate module [A cloud]: module\'s failure; resume, route or halt; its action the task leader. Its entry done with its outcome, resume, route, halt; on route, the route\'s lines added after it first (cpi/task/route), then its done logged.')
  t.alike(a.message.match(/cpi\/[a-z/-]+/g), ['cpi/task/route'], 'the route\'s command cpi/task/route, no other')
})

test('cpi/task/next: not a task\'s layer, CPI\'s main or neither, thrown', async (t) => {
  const main = scratch('cpi-main-')
  dirs.push(main)
  put(main, 'wip/README.md', '# wip/\n')
  await t.exception(next(standInExec(), { flags: { at: main } }), /not a task's layer, no steps\.md/, 'CPI\'s main: cpi/plan/next\'s')
  await t.exception(next(standInExec(), { flags: { at: join(main, 'nowhere') } }), /not a task's layer, no steps\.md/)
})

test('cpi/task/route: a failure\'s evaluation printed, A; the route the failed line carries, after it; nothing written', async (t) => {
  const failed = [ev('done', 'plan'), ev('done', 'plan-review'), ev('failed', 'plan-review', 'task-leader', 'back to plan')]
  const lines = [line('plan'), line('plan-review'), commit()]
  let r = await run(route, stand(lines, failed), 'route', [], { evaluate: true })
  t.is(r.a, `Evaluation: 1 line to add directly after plan-review; nothing written.\n${EVAL('plan-review')}`)
  t.ok(r.unchanged, 'the list as it was')
  r = await run(route, stand([...lines.slice(0, 2), EVAL('plan-review'), lines[2]], failed), 'route')
  t.is(r.a, `Routed: 3 lines to add directly after evaluate plan-review; nothing written.\n${line('plan')}\n${commit()}\n${line('plan-review')}`)
  t.alike(r.exec.entries.map(e => [e.level, e.event]), [['verbose', 'read'], ['info', 'printed']])
  await t.exception(route(standInExec(), { flags: { at: stand(lines), evaluate: true } }), /No position: no line placed yet, none to evaluate/)
})

test('cpi/task/check: well formed, its lines and its log\'s entries; a malformed line named', async (t) => {
  const r = await run(check, stand(COPY, [ev('done', 'open'), ev('done', 'plan')]), 'check')
  t.is(r.a.message, 'Well formed: steps.md, 23 lines; steps.jsonl, 2 entries.\nReport: 1 case:\nplan: a C line, no checkpoint with the collaborator')
  t.alike(r.exec.entries.map(e => [e.level, e.event]), [['verbose', 'format'], ['verbose', 'log'], ['verbose', 'report'], ['info', 'checked']])
  t.ok(r.unchanged, 'nothing written')
  await t.exception(check(standInExec(), { flags: { at: stand([COPY[0], '- 4. plan: no brackets (the task leader)']) } }), /Not well formed: steps\.md, 1 problem\.\nline 2: not a step line/)
})

test('cpi/task/measure: a layer measured, per step, its runs from the tool log, a wait apart, nothing written; not a layer thrown', async (t) => {
  const T = m => new Date(Date.parse('2026-12-10T10:00:00.000Z') + m * 60000).toISOString()
  const events = [
    { time: T(0), event: 'done', step: 'plan', by: 'task-leader', note: 'plan done' },
    { time: T(2), event: 'waiting', step: 'plan', by: 'task-leader', note: 'as it is?' },
    { time: T(5), event: 'done', step: 'commit', by: 'task-leader', note: 'committed', signedOff: false }
  ]
  const headline = { action: 'cpi/task/next', event: 'answered', level: 'info', step: null, outcome: 'ok', guid: 'g-1', time: T(1) }
  const detail = { line: 'cpi/task/next: ok, exit 0; Next: commit.', ms: 40, guid: 'g-1', time: T(1) }
  const dir = stand(LINES, events, { 'headline.jsonl': JSON.stringify(headline) + '\n', 'detail.jsonl': JSON.stringify(detail) + '\n' })
  const r = await run(measure, dir, 'measure')
  t.is(r.a.message, `Measured: 2 steps, 2 min worked and 3 min waited (${T(0)} to ${T(5)}); 1 tool runs, 40 ms, 0 not ok; 0 failed entries. With no step (step null): 1 runs, 40 ms, 0 not ok.`)
  t.alike(r.a.attachments[0].value.steps.map(s => [s.step, s.timeMs, s.waitMs]), [['plan', 120000, 180000], ['commit', 0, 0]])
  const none = await run(measure, stand(LINES, events), 'measure')
  t.ok(none.a.message.endsWith('No headline.jsonl in the layer: no tool runs recorded; each step\'s time its span only.'), none.a.message)
  t.ok(r.unchanged, 'its logs as they were')
  await t.exception(measure(standInExec(), { flags: { at: join(dir, 'nowhere') } }), /not a task's layer, no steps\.md/)
})

test('cpi/task/log: an entry appended, its event, label, by and note the arguments; the optional fields flags, typed; nothing before it rewritten', async (t) => {
  const dir = stand(LINES, [ev('done', 'plan')])
  const file = join(dir, 'steps.jsonl')
  const before = readFileSync(file, 'utf8')
  const exec = standInExec()
  const a = await log(exec, { protocol: 'cpi/task', action: 'log', uri: ['.'], args: ['done', 'commit', 'task-leader', 'the plan committed'], flags: { at: dir } })
  t.is(a.message, 'Logged: done commit, by task-leader.')
  const after = readFileSync(file, 'utf8')
  t.ok(after.startsWith(before), 'nothing before it rewritten')
  const entry = JSON.parse(after.slice(before.length))
  t.alike(Object.keys(entry), ['time', 'event', 'step', 'by', 'note'], 'its fields in the log\'s order, its time set')
  t.alike([entry.event, entry.step, entry.by, entry.note], ['done', 'commit', 'task-leader', 'the plan committed'])
  t.alike([a.attachments[0].name, a.attachments[0].type, a.attachments[0].value], ['entry', 'entry', entry], 'the entry attached')
  t.alike(exec.entries.map(e => [e.level, e.event]), [['verbose', 'append'], ['info', 'logged']])
  // the line appended, as read back
  const more = async (args, flags) => { await log(standInExec(), { args, flags: { at: dir, ...flags } }); return JSON.parse(readFileSync(file, 'utf8').trim().split('\n').at(-1)) }
  t.is((await more(['signed-off', 'module', 'task-leader', 'settled'], { with: 'collaborator' })).with, 'collaborator', '--with a string')
  t.is((await more(['done', 'evaluate module', 'task-leader', 'resumed'], { outcome: 'resume' })).outcome, 'resume', '--outcome a string; a step with its pointer, one argument')
})

test('cpi/task/log: refused at its boundary, or by append\'s shape check, nothing written; not a task\'s layer; with on any entry; no --signed-off', async (t) => {
  const dir = stand(LINES, [ev('done', 'plan')])
  const file = join(dir, 'steps.jsonl')
  const before = readFileSync(file, 'utf8')
  const refused = (args, flags, part) => t.exception(log(standInExec(), { args, flags: { at: dir, ...flags } }), part, String(part))
  const four = ['done', 'commit', 'task-leader', 'committed']
  await refused(four.slice(0, 3), {}, /Not an entry: 3 arguments, four wanted; cpi\/task\/log <event> <label> <by> <note>/)
  await refused(four, { 'signed-off': 'true' }, /--signed-off: not a flag of cpi\/task\/log/)
  await refused(four, { with: true }, /--with: no value/)
  await refused(four, { signedOff: 'true' }, /--signedOff: not a flag of cpi\/task\/log/)
  await refused(four, { step: 'commit', x: true }, /--step, --x: not a flag of cpi\/task\/log/)
  await refused(['done', 'commit', 'session', 'committed'], {}, /not a step log entry \(by not task-leader/)
  await refused(['done', '9.2', 'implementer', 'done'], {}, /step not a label/)
  await refused(['failed', 'module', 'implementer', ' '], {}, /a failure without its note/)
  await refused(['done', 'module', 'implementer', 'done'], { with: 'someone' }, /with not collaborator/)
  t.is(readFileSync(file, 'utf8'), before, 'nothing written')
  for (const event of ['done', 'failed', 'skipped']) {
    await log(standInExec(), { args: [event, 'module', 'task-leader', `${event}, with the collaborator`], flags: { at: dir, with: 'collaborator' } })
    t.is(JSON.parse(readFileSync(file, 'utf8').trim().split('\n').at(-1)).with, 'collaborator', `with on a ${event}`)
  }
  const main = scratch('cpi-main-')
  dirs.push(main)
  put(main, 'wip/README.md', '# wip/\n')
  await t.exception(log(standInExec(), { args: four, flags: { at: main } }), /not a task's layer, no steps\.md/)
})

test('cpi/task/next: a late entry for a line above placed on it, the next line from every entry; a review with a fix\'s done and no signed-off, its sign-off awaited; nothing written', async (t) => {
  const late = ev('done', 'plan', 'task-leader', 'plan again, late')
  const { a, exec, unchanged } = await run(next, stand(LINES, [ev('done', 'plan'), point(), late, ev('done', 'module', 'implementer')]), 'next')
  t.is(a.message, 'Awaiting: module, done, its sign-off awaited (the reviewer).', 'the late entry placed on plan, above; the position module')
  t.alike(a.attachments.map(x => x.name), ['next'], 'nothing unplaced, no other attachment')
  t.ok(unchanged, 'its list and its log as they were')
  t.alike(exec.entries.map(e => [e.level, e.event]), [['verbose', 'read'], ['info', 'said']], 'no warning')
  const fix = ev('done', 'module', 'task-leader', 'a fix between the review\'s rounds')
  let r = await run(next, stand(LINES, [ev('done', 'plan'), point(), ev('done', 'module', 'implementer'), fix]), 'next')
  t.is(r.a.message, 'Awaiting: module, done, its sign-off awaited (the reviewer).', 'a fix\'s done, no signed-off: its sign-off awaited')
  r = await run(next, stand(LINES, [ev('done', 'plan'), point(), ev('done', 'module', 'implementer'), ev('signed-off', 'module', 'reviewer'), fix]), 'next')
  t.is(r.a.attachments[0].value.step, 'commit', 'a fix after its signed-off never reopening it')
})

test('cpi/task/next: after a failure, or after an evaluation\'s route, the route\'s lines reached down first: the failure\'s own note, the route hint kept', async (t) => {
  const lines = [line('plan'), line('plan-review'), commit()]
  const failed = [ev('done', 'plan'), ev('failed', 'plan-review', 'task-leader', 'back to plan')]
  let r = await run(next, stand(lines, failed), 'next')
  t.is(r.a.message, 'plan-review failed: back to plan; its done to follow once it is resolved.')
  t.is(r.a.attachments[0].value.last.note, 'back to plan', 'the failure\'s own note')
  // an entry after the failure, placed above or with the step under way:
  // the failure's note still said
  const after = [ev('done', 'plan', 'task-leader', 'plan fixed, late'), { ...ev('signed-off', 'reviewer', 'task-leader', 'the reviewer\'s profile signed off'), with: 'collaborator' }]
  r = await run(next, stand(lines, [...failed, ...after]), 'next')
  t.is(r.a.message, 'plan-review failed: back to plan; its done to follow once it is resolved.', 'an entry after the failure never replacing its note')
  const routed = [...lines.slice(0, 2), EVAL('plan-review'), line('plan'), commit(), line('plan-review')]
  const evaluated = [...failed, { ...ev('done', 'evaluate plan-review', 'task-leader', 'routed'), outcome: 'route' }]
  r = await run(next, stand(routed, evaluated), 'next')
  t.is(r.a.attachments[0].value.position, 4, 'the route\'s plan, below the evaluation')
  t.ok(r.a.message.endsWith('Its evaluation\'s outcome route: the route\'s lines, added before it, next.'), 'the route hint kept')
  r = await run(next, stand(routed, [...evaluated, after[1]]), 'next')
  t.ok(r.a.message.endsWith('Its evaluation\'s outcome route: the route\'s lines, added before it, next.'), 'a profile\'s sign-off after the evaluation, with the step under way, never losing the route hint')
  r = await run(next, stand(routed, [...evaluated, ev('done', 'plan', 'task-leader', 'plan again')]), 'next')
  t.alike([r.a.attachments[0].value.step, r.a.attachments[0].value.position], ['commit', 5], 'plan again placed down first, on the route\'s plan, not the one above')
})

test('cpi/task/route and cpi/task/measure: on every entry placed, one whose label is no line counted for the step under way', async (t) => {
  const lines = [line('plan'), line('plan-review'), commit()]
  const events = [ev('done', 'plan'), ev('done', 'plan-review', 'reviewer'), ev('done', 'plan', 'task-leader', 'plan fixed, late'), { ...ev('signed-off', 'reviewer', 'task-leader', 'the reviewer\'s profile signed off'), with: 'collaborator' }, ev('failed', 'plan-review', 'task-leader', 'back to plan')]
  const r = await run(route, stand(lines, events), 'route', [], { evaluate: true })
  t.is(r.a, `Evaluation: 1 line to add directly after plan-review; nothing written.\n${EVAL('plan-review')}`, 'the position plan-review, the late entry and the profile\'s moving it not')
  const m = await run(measure, stand(lines, events), 'measure')
  const steps = m.a.attachments[0].value.steps
  t.alike(steps.map(s => [s.step, s.timeMs / 60000, s.failed]), [['plan', 1, 0], ['plan-review', 3, 1]], 'the late plan entry on plan; the profile\'s sign-off, no line, plan-review\'s, the step under way')
  t.ok(m.a.message.startsWith('Measured: 2 steps, 4 min worked and 0 min waited'), m.a.message)
  t.ok(!m.a.message.includes('left out'), 'nothing left out')
})

test('cpi/task/check: each entry\'s shape checked itself, a bad one named by its line; the report, each case it detects a line, refusing nothing', async (t) => {
  const odd = { ...ev('done', 'plan'), by: 'session' }
  await t.exception(check(standInExec(), { flags: { at: stand(LINES, [ev('done', 'plan'), odd]) } }), /steps\.jsonl:2: not a step log entry \(by not task-leader/)
  await t.exception(check(standInExec(), { flags: { at: stand(LINES, [ev('done', 'plan'), { ...ev('done', 'module'), extra: 1 }]) } }), /steps\.jsonl:2: not a step log entry \(extra not of the shape\)/)
  const checkpoint = { ...ev('checkpoint', 'plan'), outcome: 'approved' }
  const dir = stand(LINES, [ev('done', 'plan'), checkpoint, point(), ev('done', 'module', 'implementer'), ev('done', 'plan', 'task-leader', 'plan again, late')])
  const r = await run(check, dir, 'check')
  t.is(r.a.message, 'Well formed: steps.md, 5 lines; steps.jsonl, 5 entries.\nReport: 2 cases:\nmodule: a review, no signed-off\nmodule: a C line, no checkpoint with the collaborator', 'a case a line; plan its checkpoint, no case')
  t.alike(r.a.attachments[0].value.map(c => [c.case, c.step, c.position]), [['unsigned', 'module', 3], ['unchecked', 'module', 3]], 'the report attached')
  t.ok(r.unchanged, 'nothing written')
  const clean = await run(check, stand(LINES, [ev('done', 'plan'), checkpoint, point()]), 'check')
  t.is(clean.a.message, 'Well formed: steps.md, 5 lines; steps.jsonl, 3 entries.\nReport: no case.')
  t.alike(clean.a.attachments[0].value, [])
})

test('cpi/task/route, check and measure: not a task\'s layer, CPI\'s main or neither, thrown as cpi/task/next', async (t) => {
  const main = scratch('cpi-main-')
  dirs.push(main)
  put(main, 'wip/README.md', '# wip/\n')
  for (const [fn, name] of [[route, 'route'], [check, 'check'], [measure, 'measure']]) {
    await t.exception(fn(standInExec(), { flags: { at: main } }), /not a task's layer, no steps\.md/, `${name}: CPI's main`)
    await t.exception(fn(standInExec(), { flags: { at: join(main, 'nowhere') } }), /^Error: .*nowhere: not a task's layer, no steps\.md$/, `${name}: neither`)
  }
})

test('cpi/task/log: a note with a line\'s label and with any word, a waiting, each appended, the next line unchanged; open\'s done, by task-creator, appended', async (t) => {
  const dir = stand([line('open'), ...LINES], [])
  const file = join(dir, 'steps.jsonl')
  const logged = async (...args) => { await log(standInExec(), { args, flags: { at: dir } }); return JSON.parse(readFileSync(file, 'utf8').trim().split('\n').at(-1)) }
  const nextStep = async () => (await run(next, dir, 'next')).a.attachments[0].value.step
  t.is((await logged('done', 'open', 'task-creator', 'the layer opened')).by, 'task-creator')
  t.is(await nextStep(), 'plan', 'open done')
  for (const args of [['note', 'plan', 'task-leader', 'a line\'s label'], ['note', 'override', 'task-leader', 'any word'], ['waiting', 'plan', 'task-leader', 'which of the two']]) {
    const e = await logged(...args)
    t.alike([e.event, e.step, e.by, e.note], args, `${args[0]} ${args[1]}, appended`)
    t.is(await nextStep(), 'plan', 'the next line unchanged')
  }
})

test('cpi/task/log --dry-run: the entry checked, nothing appended to the step log', async (t) => {
  const dir = stand(LINES, [ev('done', 'plan')])
  const r = await run(log, dir, 'log', ['done', 'commit', 'task-leader', 'the plan committed'], { 'dry-run': true })
  t.is(r.a.message, 'Dry run: done commit, by task-leader, would be appended to steps.jsonl; nothing appended.')
  const { time, ...v } = r.a.attachments[0].value
  t.alike([v, Number.isNaN(Date.parse(time))], [{ event: 'done', step: 'commit', by: 'task-leader', note: 'the plan committed' }, false], 'the entry checked, its time set, as append would')
  t.alike(r.exec.entries.map(e => [e.level, e.event]), [['info', 'dryRun']])
  t.ok(r.unchanged, 'nothing appended')
  await t.exception(log(standInExec(), { args: ['done', 'commit', 'session', 'committed'], flags: { at: dir, 'dry-run': true } }), /not a step log entry \(by not task-leader/, 'a bad entry refused by the same check')
  t.is(readFileSync(join(dir, 'steps.jsonl'), 'utf8').split('\n').filter(Boolean).length, 1, 'the log its one entry')
})

hook('removed after', () => { for (const d of dirs) rmSync(d, { recursive: true, force: true }) })
