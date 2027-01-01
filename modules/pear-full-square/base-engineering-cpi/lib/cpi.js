// CPI found from the working directory, not from the code's place: the
// checkout a handler runs in, or, in a task layer's worktree, the checkout
// of its git common directory; its sources/ beside it; a JSON
// file read.
//   cpiOf(at = cwd)   CPI's checkout, the real path: the folder holding
//                     the git common directory of at (its .git); thrown,
//                     said, when at is in no git checkout
//   sourcesOf(cpi)    its sources/: <cpi>/sources
//   SOURCES_JSON      the sources list, the repositories sources/code/ is
//                     cloned from, relative to CPI's root: under scripts/
//                     until cpi-switch-over
//   readJson(file)    a JSON file, parsed
import process from 'bare-process'
import { readFileSync, realpathSync } from 'bare-fs'
import { read } from './run.js'

export function cpiOf (at = process.cwd()) {
  const r = read('git', ['-C', at, 'rev-parse', '--path-format=absolute', '--git-common-dir'])
  const common = String(r.stdout).trim()
  if (r.status !== 0 || !common.endsWith('/.git')) throw new Error(`${at}: not in CPI's checkout nor a task layer's worktree (${String(r.stderr ?? '').trim() || common})`)
  return realpathSync(common.slice(0, -'/.git'.length))
}

export const sourcesOf = cpi => `${cpi}/sources`

export const SOURCES_JSON = 'scripts/sources.json'

export const readJson = f => JSON.parse(readFileSync(f, 'utf8'))
