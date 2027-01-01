// lib/packages.js on a stand-in root, a scratch folder: a package's list,
// none without one; whether a folder is active; the platforms, a sources folder's haicc pins', in
// their order; the listed packages (any status, sorted; a module,
// third-party code, one not cloned, one not listed left out). Removed
// after.
import test, { hook } from 'brittle'
import { rmSync, mkdirSync } from 'bare-fs'
import { join } from 'bare-path'
import { listOf, isActive, platformsOf, listedPackages } from '../../index.js'
import { put, scratch } from '../stand-in.js'

const root = scratch('cpi-packages-test-')
const files = {
  'pkg-org/base-b/package.json': { name: 'base-b', status: 'active', signoff: {} },
  'pkg-org/base-a/package.json': { name: 'base-a', status: 'active', signoff: {} },
  'pkg-org/base-a/mrepo/packages/.layer.json': { packages: ['pkg-org/base-b', 'pkg-org/base-a'] },
  'pkg-org/base-c/package.json': { name: 'base-c', status: 'dormant', signoff: {} },
  'pkg-org/base-c/mrepo/packages/.layer.json': {},
  'pkg-org/notes.txt': 'not a package\n',
  'docs-org/docs-a/package.json': { name: 'docs-a', status: 'active', docs: true },
  'tpl-org/tpl-x/package.json': { name: 'tpl-x', status: 'planned', template: 'pkg-org/base-docs-package' },
  'mod-org/base-m/package.json': { name: 'base-m', status: 'active' },
  'tp-org/avsc/package.json': { name: 'avsc', version: '1.0.0' },
  'node_modules/base-m/package.json': { name: 'base-m', signoff: {} },
  'package.json': { name: 'root', workspaces: [] },
  'sources/haicc/pins': "# pins: a stand-in\nBARE_PLATFORMS='linux-x64 darwin-arm64'\nBARE_linux_x64_FILE=x.tgz\n"
}
for (const [f, v] of Object.entries(files)) put(root, f, typeof v === 'string' ? v : JSON.stringify(v))
mkdirSync(join(root, 'other'))

test('listOf, isActive: a package\'s list, and whether it is active', (t) => {
  t.alike(listOf(root, 'pkg-org/base-a'), ['pkg-org/base-b', 'pkg-org/base-a'], 'a list')
  t.alike(listOf(root, 'pkg-org/base-c'), [], 'a list without packages')
  t.alike(listOf(root, 'pkg-org/base-b'), [], 'no list')
  t.alike([isActive(join(root, 'pkg-org/base-a')), isActive(join(root, 'pkg-org/base-c')), isActive(join(root, 'tpl-org/tpl-x')), isActive(join(root, 'other'))], [true, false, false, false], 'active')
})

test('platformsOf, listedPackages: a root\'s platforms and its listed packages', (t) => {
  t.alike(platformsOf(join(root, 'sources')), ['linux-x64', 'darwin-arm64'], 'the pins\', in their order')
  t.alike(listedPackages(root, ['tpl-org/tpl-x', 'pkg-org/base-c', 'mod-org/base-m', 'tp-org/avsc', 'pkg-org/base-gone', 'pkg-org/base-a']), ['pkg-org/base-a', 'pkg-org/base-c', 'tpl-org/tpl-x'], 'any status, sorted; a module, third-party code, one not cloned, one not listed left out')
})

hook('removed after', () => rmSync(root, { recursive: true, force: true }))
