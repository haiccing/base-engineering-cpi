// The packages of a root (sources/code/), read from its folders, CPI's own:
// nothing listed in code.
//   listOf(root, pkg) -> [package...]: a package's list, its
//     mrepo/packages/.layer.json's packages; none without one
//   listedPackages(code, listed) -> [<org>/<package>...], sorted: the
//     repositories listed (sources.json's code) whose clone in code/ has a
//     package.json carrying a package's fields, docs, template or signoff
//     (haiccing/base-docs-package, "package.json"); the list haicc's download
//     takes (cpi/plan/sources)
//   isActive(dir) -> whether: its package.json's status `active`
//   platformsOf(sources) -> [<os>-<arch>...]: the platforms, a sources
//     folder's haicc pins' (haicc/pins, BARE_PLATFORMS='<os>-<arch> ...'),
//     in their order
import { existsSync, readFileSync } from 'bare-fs'
import { readJson } from './cpi.js'

const isPackage = pj => 'docs' in pj || 'template' in pj || 'signoff' in pj

export function listOf (root, pkg) {
  const f = `${root}/${pkg}/mrepo/packages/.layer.json`
  return existsSync(f) ? readJson(f).packages ?? [] : []
}

export const listedPackages = (code, listed) => listed.filter(r => existsSync(`${code}/${r}/package.json`) && isPackage(readJson(`${code}/${r}/package.json`))).sort()

export const isActive = dir => existsSync(`${dir}/package.json`) && readJson(`${dir}/package.json`).status === 'active'

export const platformsOf = sources => /^BARE_PLATFORMS='([^']*)'$/m.exec(readFileSync(`${sources}/haicc/pins`, 'utf8'))[1].split(' ')
