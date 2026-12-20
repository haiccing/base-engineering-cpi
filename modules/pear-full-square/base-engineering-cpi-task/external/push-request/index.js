// push-request: cpi/task/push-request <org>/<package>, local's (README.md
// beside it): from the layer's root, a package of the task released at
// release, its changed modules and its base folders sent by push request
// from the release built in the task, its bundle in workspace/build/ (its
// entry in the build's manifest, as cpi/task/publish reads it); a task's
// packages each so, in push's order. CPI's part the bookkeeping: local's
// own copies (lib/repos.js), each synced with GitHub, the checks, and each
// copy's commit and push; the comparing and the writing the builder's
// (base-package-builder): bundle/module-push writes each changed module
// into its copy, bundle/base-push the base folders into the copy of the
// package's base package, where its package.json names a base, each
// answering what it wrote, a line each. Checked before anything is
// written: each module the package carries, its base in
// workspace/bases.json, its main that base, or its last commit this task's
// push request (a rerun, or a module another package of the task carries,
// sent with the first); a main moved on thrown, named, nothing written. The
// base package's main not checked (a known issue, README.md). Then each
// copy the builder wrote committed and pushed to its main, `<label>: push
// request, from <package>'s release <tag>, engineering-cpi task/<label> at
// <sha>`: the tag the release's, r-<commit, 7> of the package's
// signoff.package on its main (cpi/task/publish's), the sha the task's
// signed-off commit, as push's: the last commit line's, the layer's commit
// that added its done to the step log (its first appearance in git log --
// steps.jsonl); either missing, thrown, nothing written. One with nothing
// to send, said. --dry-run: the
// builder's dry runs, what it would write said, nothing written, committed
// or pushed.
import process from 'bare-process'
import { readFileSync, existsSync } from 'bare-fs'
import { inLayer, run, git, cpiOf, packages, bases, carried, readJson, entriesOf, root, copyOf, pushCopy, mainOf, LOG } from 'base-engineering-cpi'
import { modulePush, basePush } from 'base-package-builder'

const USAGE = 'cpi/task/push-request <org>/<package> [--dry-run]'

// The form's arguments: one package, no flag but --dry-run; -> what is
// wrong, or null.
function usageOf (args, flags) {
  const unknown = Object.keys(flags).filter(k => k !== 'dry-run' || flags[k] !== true)
  if (unknown.length) return `${unknown.map(k => `--${k}`).join(', ')}: not a flag of cpi/task/push-request`
  if (args.length !== 1) return args.length ? `${args.length} arguments, one package` : 'no package given'
  return null
}

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`
const short = c => c.slice(0, 7)

// Each module's copy, its main its base or this task's push request
// there already: -> its copies; a main moved on thrown, named.
function checked (modules, label, cpi) {
  const base = bases()
  return modules.map(m => {
    if (!base[m]) throw new Error(`${m}: no base in workspace/bases.json (cpi/task/update)`)
    const at = copyOf(m, cpi)
    const main = mainOf(at)
    if (main !== base[m] && !run('git', ['-C', at, 'log', '-1', '--format=%s']).startsWith(`${label}: push request, `)) throw new Error(`${m}: its repository moved on since the package took it, its main ${main}, its base ${base[m]}; nothing written`)
    return { module: m, at }
  })
}

// The release's tag: the package's signoff.package on its main, local's
// copy, as cpi/task/publish tags it; none, thrown.
function tagOf (name, cpi) {
  const commit = readJson(`${copyOf(name, cpi)}/package.json`).signoff?.package?.commit
  if (!commit) throw new Error(`${name}: no signoff.package on its main, no release (cpi/task/push, cpi/task/publish); nothing written`)
  return `r-${commit.slice(0, 7)}`
}

// The task's signed-off commit: the last commit line's, the layer's commit
// that added its done (the step log's last done of a commit line, as
// written); none, thrown.
function signedOf () {
  const lines = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n').filter(Boolean) : []
  const done = lines.findLast(l => { const e = JSON.parse(l); return e.event === 'done' && e.step === 'commit' })
  const sha = done && git('log', '--reverse', '--format=%H', '-S', done, '--', LOG).split('\n')[0]
  if (!sha) throw new Error(`${LOG}: no commit line done and committed, no signed-off commit; nothing written`)
  return sha
}

// A copy the builder wrote committed and pushed: -> its commit, null with
// nothing to commit.
function sent (at, msg) {
  if (!run('git', ['-C', at, 'status', '--porcelain'])) return null
  run('git', ['-C', at, 'add', '-A'])
  run('git', ['-C', at, 'commit', '-q', '-m', msg])
  pushCopy(at)
  return run('git', ['-C', at, 'rev-parse', 'HEAD'])
}

export async function pushRequest (exec, { args = [], flags = {} } = {}) {
  const wrong = usageOf(args, flags)
  if (wrong) throw new Error(`${USAGE}: ${wrong}`)
  const dryRun = flags['dry-run'] === true
  const name = args[0]
  inLayer('.')
  const cpi = cpiOf('.')
  const pkgs = packages(cpi)
  if (!pkgs.includes(name)) throw new Error(`${USAGE}: ${name}, not a package of the task (${pkgs.join(', ') || 'none in workspace/'})`)
  const build = `${process.cwd()}/workspace/build`
  const entry = entriesOf(build, name.split('/')[0])[name]
  if (!entry) throw new Error(`${name}: not in workspace/build/, no release built (cpi/task/integrate, cpi/task/publish)`)
  const bundle = `${build}/${entry.file}`
  const release = `workspace/build/${entry.file}`
  const basePkg = readJson(`workspace/${name}/package.json`).base ?? null
  const label = git('symbolic-ref', '--short', 'HEAD').slice('task/'.length)
  const msg = `${label}: push request, from ${name}'s release ${tagOf(name, cpi)}, engineering-cpi task/${label} at ${signedOf()}`

  const copies = await exec.step('checks', c => `Checked: ${count(c.length, 'module', 'modules')}, each at its base or sent already.`, () => checked(carried(name), label, cpi))
  const baseAt = basePkg && await exec.step('baseCopy', a => `${basePkg}: local's copy ${a}.`, () => copyOf(basePkg, cpi))
  const value = { package: name, release, modules: [], base: null }
  const parts = []
  const would = dryRun ? 'would send' : 'sent'

  if (copies.length) {
    const said = await modulePush(exec, { args: [bundle], flags: { modules: root(cpi), 'dry-run': dryRun } })
    const written = said.split('\n').map(l => /^(?:Written|To write): ([^,]+),/.exec(l)?.[1]).filter(Boolean)
    for (const { module, at } of copies.filter(c => written.includes(c.module))) {
      const commit = dryRun ? null : await exec.step('module', k => `${module}: ${k ? `pushed ${k}` : 'nothing to commit'}.`, () => sent(at, msg))
      value.modules.push({ module, commit })
    }
    parts.push(value.modules.length ? `${count(value.modules.length, 'module', 'modules')} ${would} (${value.modules.map(m => m.commit ? `${m.module} ${short(m.commit)}` : m.module).join(', ')})` : `its ${count(copies.length, 'module', 'modules')} the same`)
  }
  if (basePkg) {
    const said = await basePush(exec, { args: [bundle], flags: { base: baseAt, 'dry-run': dryRun } })
    const changed = said.startsWith('Written: ') || said.startsWith('Dry run: ')
    const commit = !dryRun && changed ? await exec.step('base', k => `${basePkg}: ${k ? `pushed ${k}` : 'nothing to commit'}.`, () => sent(baseAt, msg)) : null
    value.base = { repo: basePkg, commit }
    parts.push(changed ? `its base folders ${would} to ${basePkg}${commit ? ` ${short(commit)}` : ''}` : `its base folders the same as ${basePkg}'s`)
  }
  const what = parts.length ? parts.join('; ') : 'no modules and no base, nothing to send'
  const said = dryRun
    ? `Dry run: ${name}, from its release ${release}: ${what}; nothing written, committed or pushed.`
    : `Push requests: ${name}, from its release ${release}: ${what}.`
  exec.log('info', dryRun ? 'dryRun' : 'sent', said)
  return { message: said, attachments: [{ name: 'push-request', type: 'push-request', value }] }
}
