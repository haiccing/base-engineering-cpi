// update: cpi/task/update <org>/<package> [--bases], a package brought up
// from sources before test, its modules and its base folders (README.md
// beside it), from the layer's root. CPI's part the bookkeeping: each
// module's repository, and the base package's where the package names a
// base (its package.json's base), cloned from its main into a folder of its
// own, removed after; the comparing and the writing the builder's
// (base-package-builder): bundle/module-update over the package's modules,
// then bundle/base-update over its base folders, each answering what it
// found and wrote, a line each; a module whose test files differ stops it,
// the builder's, nothing written. Then each clone's commit recorded in
// workspace/bases.json (lib/workspace.js), the modules', the ones the
// copies now are, and the base package's where none is recorded (one
// recorded kept, as --bases keeps it: one key serving a repository's copy
// and a base package's base, docs/execution/layers.md's known issue); the
// package's movedOn removed. A
// package without modules/ (a new package's repository, empty but its
// LICENSE): its base folders alone, or nothing. The argument a package of
// the task set up, its folder and its base (lib/workspace.js's isSetUp),
// one mistyped or absent thrown. --bases, a package made in the task: its
// modules' and its base package's bases recorded, nothing compared or
// replaced: one without a base, its repository's main; one with one kept
// (a module another package of the task carries). Nothing committed (the
// next commit line, cpi/task/commit). --dry-run: the builder's dry runs on
// the clones, what would be written said, nothing brought in or recorded
// (a scratch clone not the action's write); with --bases, the bases it
// would record read.
import process from 'bare-process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'bare-fs'
import { moduleUpdate, baseUpdate } from 'base-package-builder'
import { inLayer, run, cpiOf, isSetUp, bases, setBase, carried, readJson } from 'base-engineering-cpi'

const USAGE = 'cpi/task/update <org>/<package> [--bases]'
const NAME = /^[a-z0-9-]+\/[a-z0-9-]+$/

// The form's arguments: one package, the flag --bases alone; -> what is
// wrong, or null.
function usageOf (args, flags) {
  if (args.length !== 1) return args.length ? `${args.length} arguments, one package` : 'no package given'
  if (!NAME.test(args[0])) return `${args[0]}, not <org>/<package>`
  const unknown = Object.keys(flags).filter(k => !['bases', 'dry-run'].includes(k) || flags[k] !== true)
  if (unknown.length) return `${unknown.map(k => `--${k}`).join(', ')}: not a flag of cpi/task/update`
  return null
}

const short = c => c.slice(0, 7)
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`

// --bases: each repository's base where it has none, its repository's
// main; recorded unless a dry run.
function recordedOf (repos, dryRun) {
  const recorded = repos.filter(r => !bases()[r])
    .map(r => ({ module: r, commit: run('git', ['ls-remote', `https://github.com/${r}`, 'HEAD']).split(/\s/)[0] }))
  if (!dryRun) for (const { module, commit } of recorded) setBase(module, commit)
  return { recorded, kept: repos.filter(r => !recorded.some(x => x.module === r)) }
}

// Each repository cloned from its main into a folder: -> { <org>/<name>: commit }.
function cloned (repos, at) {
  const commits = {}
  for (const r of repos) {
    run('git', ['clone', '-q', '--depth', '1', `https://github.com/${r}`, `${at}/${r}`])
    commits[r] = run('git', ['-C', `${at}/${r}`, 'rev-parse', 'HEAD'])
  }
  return commits
}

// The builder's lines naming a module replaced (or to be), its clone's commit.
const movedOf = (said, commits) => said.split('\n').map(l => /^(?:Replaced|To replace): ([^,]+),/.exec(l)?.[1]).filter(Boolean)
  .map(module => ({ module, commit: commits[module] }))
// The builder's lines naming a file written (or to be).
const filesOf = said => said.split('\n').filter(l => /^(?:Added|Changed|Removed): /.test(l))

// The bases recorded, but the one kept, movedOn removed: -> whether the
// package carried the note.
function recorded (pkg, commits, kept) {
  for (const [r, c] of Object.entries(commits)) if (r !== kept) setBase(r, c)
  if (!existsSync(`${pkg}/package.json`)) return false
  const pj = readJson(`${pkg}/package.json`)
  if (!('movedOn' in pj)) return false
  delete pj.movedOn
  writeFileSync(`${pkg}/package.json`, JSON.stringify(pj, null, 2) + '\n')
  return true
}

export async function update (exec, { args = [], flags = {} } = {}) {
  const wrong = usageOf(args, flags)
  if (wrong) throw new Error(`${USAGE}: ${wrong}`)
  const name = args[0]
  inLayer('.')
  if (!isSetUp(name, cpiOf('.'))) throw new Error(`${USAGE}: ${name}, not a package of the task set up (workspace/${name}, its base in workspace/bases.json)`)
  const pkg = `workspace/${name}`
  const modules = carried(name)
  const base = existsSync(`${pkg}/package.json`) ? readJson(`${pkg}/package.json`).base ?? null : null
  if (!modules.length && !base) {
    const said = `${name}: no modules and no base, nothing to update.`
    exec.log('info', 'none', said)
    return { message: said, attachments: [{ name: 'update', type: 'update', value: { package: name, moved: [], noteRemoved: false } }] }
  }
  const dryRun = flags['dry-run'] === true
  if (flags.bases === true) {
    const repos = base ? [...modules, base] : modules
    const { recorded, kept } = await exec.step('bases', r => `${count(r.recorded.length, 'base', 'bases')} ${dryRun ? 'to record' : 'recorded'}, ${r.kept.length} kept.`, () => recordedOf(repos, dryRun))
    const said = `${dryRun ? 'Dry run: ' : ''}${name}: its ${base ? 'modules\' and its base package\'s' : 'modules\''} bases: ${recorded.length ? `${dryRun ? 'would be recorded' : 'recorded'}, ${recorded.map(r => `${r.module} ${short(r.commit)}`).join(', ')}` : 'none recorded'}; ${kept.length ? `kept, ${kept.join(', ')}` : 'none kept'}; nothing compared or replaced, nothing committed.`
    exec.log('info', dryRun ? 'dryRun' : 'bases', said)
    return { message: said, attachments: [{ name: 'update', type: 'update', value: { package: name, recorded, kept } }] }
  }
  const tmp = mkdtempSync(`${process.env.TMPDIR || '/tmp'}/cpi-update-`)
  try {
    const commits = await exec.step('clone', c => `${count(Object.keys(c).length, 'repository', 'repositories')} cloned from main.`, () => ({ ...cloned(modules, `${tmp}/modules`), ...(base ? cloned([base], `${tmp}/base`) : {}) }))
    const value = { package: name, moved: [] }
    const parts = []
    if (modules.length) {
      const said = await moduleUpdate(exec, { args: [pkg], flags: { modules: `${tmp}/modules`, 'dry-run': dryRun } })
      value.moved = movedOf(said, commits)
      parts.push(`its modules ${value.moved.length ? `${dryRun ? 'to replace' : 'replaced'}, ${value.moved.map(m => `${m.module} ${short(m.commit)}`).join(', ')}` : 'the same'}`)
    }
    if (base) {
      const said = await baseUpdate(exec, { args: [pkg], flags: { base: `${tmp}/base/${base}`, 'dry-run': dryRun } })
      value.base = { repo: base, commit: commits[base], files: filesOf(said) }
      parts.push(`its base folders from ${base} ${short(commits[base])} ${value.base.files.length ? `${dryRun ? 'to write' : 'written'}, ${count(value.base.files.length, 'file', 'files')}` : 'the same'}`)
    }
    if (dryRun) {
      const said = `Dry run: ${name}: ${parts.join('; ')}; nothing brought in, no base recorded, nothing committed.`
      exec.log('info', 'dryRun', said)
      return { message: said, attachments: [{ name: 'update', type: 'update', value: { ...value, noteRemoved: false } }] }
    }
    // the base package's base, once recorded, kept
    const kept = base && bases()[base] ? base : null
    const n = Object.keys(commits).length - (kept ? 1 : 0)
    value.noteRemoved = await exec.step('record', `${count(n, 'base', 'bases')} recorded${kept ? `, ${kept}'s kept` : ''}.`, () => recorded(pkg, commits, kept))
    const said = `${name}: ${parts.join('; ')}; ${kept ? `${n ? 'the modules\' bases recorded, ' : ''}the base package's kept, ${short(bases()[kept])}` : 'each base recorded'}${value.noteRemoved ? ', movedOn removed' : ''}; nothing committed.`
    exec.log('info', 'updated', said)
    return { message: said, attachments: [{ name: 'update', type: 'update', value }] }
  } finally { rmSync(tmp, { recursive: true, force: true }) }
}
