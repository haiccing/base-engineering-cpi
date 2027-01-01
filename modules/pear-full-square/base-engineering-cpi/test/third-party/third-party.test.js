// lib/third-party.js on scratch folders: the list's file, CPI's path given;
// githubOf, a GitHub entry's repository, another none; readList: the
// list's dependencies, a name twice or a spec of another form thrown,
// named; thirdParty on an empty list (no
// npm, nothing fetched): the root's node_modules/ replaced whole, the
// staging folder removed. npm and GitHub left out: the planning list's
// sources update's. Removed after.
import test, { hook } from 'brittle'
import { rmSync, existsSync, readdirSync } from 'bare-fs'
import { join } from 'bare-path'
import { thirdPartyList, githubOf, readThirdPartyList, thirdParty } from '../../index.js'
import { put, scratch } from '../stand-in.js'

const dir = scratch('cpi-third-party-test-')

test('thirdPartyList, githubOf', (t) => {
  t.is(thirdPartyList('/x/cpi'), '/x/cpi/scripts/third-party.json', 'under scripts/ in CPI\'s checkout')
  t.alike(githubOf('github:tp-org/avsc'), { repo: 'tp-org/avsc' })
  t.alike([githubOf('latest'), githubOf('npm:bare-node-fs@latest'), githubOf('github:tp-org/avsc#abc'), githubOf(undefined)], [null, null, null, null], 'another form, none')
})

test('readList: the dependencies; a name twice, a spec of another form thrown, named', (t) => {
  const f = join(dir, 'list.json')
  const deps = { a: 'latest', b: 'npm:bare-node-b@latest', c: 'github:tp-org/c' }
  put(dir, 'list.json', JSON.stringify({ dependencies: deps }, null, 2))
  t.alike(readThirdPartyList(f), deps)
  put(dir, 'list.json', '{\n  "dependencies": {\n    "a": "latest",\n    "a": "latest"\n  }\n}\n')
  t.exception(() => readThirdPartyList(f), /entries clashing, named twice: a/)
  put(dir, 'list.json', JSON.stringify({ dependencies: { a: '^1.0.0', b: 'github:tp-org/b#abc' } }))
  t.exception(() => readThirdPartyList(f), /not latest, npm:<real>@latest nor github:<org>\/<repo>: a: \^1\.0\.0, b: github:tp-org\/b#abc/)
})

test('thirdParty: an empty list, the root\'s node_modules/ replaced whole, the stage removed', (t) => {
  const code = join(dir, 'code')
  put(code, 'node_modules/old/index.js', 'old\n')
  const sources = join(dir, 'sources')
  const r = thirdParty({}, { code, sources })
  t.alike(r, { packages: 0, github: [], addons: 0 })
  t.alike(readdirSync(join(code, 'node_modules')), [], 'replaced whole')
  t.is(existsSync(join(sources, '.third-party.tmp')), false, 'the stage removed')
})

hook('removed after', () => rmSync(dir, { recursive: true, force: true }))
