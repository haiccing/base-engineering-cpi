// lib/cpi.js: CPI found from the working directory on a stand-in CPI (a git
// checkout, its origin a bare repository in a scratch folder, never CPI's
// own): from its root, a folder in it and a layer's worktree (git worktree
// add), its real path; a folder in no checkout thrown; its sources/; a JSON
// file read. Removed after.
import test, { hook } from 'brittle'
import { rmSync, mkdirSync, symlinkSync } from 'bare-fs'
import { join } from 'bare-path'
import { cpiOf, sourcesOf, readJson } from '../../index.js'
import { put, scratch, git, cpiCheckout } from '../stand-in.js'

const dirs = []
const tmp = name => { const d = scratch(name); dirs.push(d); return d }

test('cpiOf: its checkout, from its root, a folder in it, a layer\'s worktree; a link resolved; no checkout thrown', (t) => {
  const root = tmp('cpi-cpi-')
  const cpi = cpiCheckout(join(root, 'cpi'), join(root, 'origins'))
  put(cpi, 'docs/README.md', '# docs\n')
  t.is(cpiOf(cpi), cpi, 'its root')
  t.is(cpiOf(join(cpi, 'docs')), cpi, 'a folder in it')
  git(cpi, 'worktree', 'add', '-q', '-b', 'task/x', join(root, 'layer'))
  t.is(cpiOf(join(root, 'layer')), cpi, 'a layer\'s worktree: its git common directory\'s checkout')
  mkdirSync(join(root, 'layer', 'workspace', 'also'), { recursive: true })
  t.is(cpiOf(join(root, 'layer', 'workspace', 'also')), cpi, 'a folder in the layer')
  symlinkSync(cpi, join(root, 'linked'))
  t.is(cpiOf(join(root, 'linked')), cpi, 'through a link, the real path')
  mkdirSync(join(root, 'none'))
  t.exception(() => cpiOf(join(root, 'none')), /none: not in CPI's checkout nor a task layer's worktree/, 'no checkout')
  t.is(sourcesOf(cpi), `${cpi}/sources`)
})

test('readJson: a JSON file', (t) => {
  const dir = tmp('cpi-json-')
  put(dir, 'release/pkg-org/manifest.json', JSON.stringify({ packages: { 'pkg-org/a': { file: 'pkg-org/a.bundle', addons: [] } } }))
  t.alike(readJson(join(dir, 'release/pkg-org/manifest.json')).packages['pkg-org/a'].addons, [])
})

hook('removed after', () => { for (const d of dirs) rmSync(d, { recursive: true, force: true }) })
