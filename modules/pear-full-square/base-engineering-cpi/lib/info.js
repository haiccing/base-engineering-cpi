// Info and code (base-docs-hdlc, "Validation", "Code and info"): of a file's
// change, whether it is code. Info: a page written by hand (*.md), a
// LICENSE, and package.json's description, status, pending, signoff. Code:
// everything else, code and its set-up, and what a build generates
// (modules/, test-reports/).
//   codeOf(path, before, after) -> whether the change is code: path relative
//     to the repository, before and after null where the file is not,
//     package.json's its text, another's '' (its path decides)
const INFO_KEYS = ['description', 'status', 'pending', 'signoff']

export function codeOf (path, before, after) {
  if (path.startsWith('modules/') || path.startsWith('test-reports/')) return true
  if (path.endsWith('.md') || path.split('/').pop() === 'LICENSE') return false
  if (path !== 'package.json' || before === null || after === null) return true
  // catch: a package.json that does not parse, its change code
  const plain = t => { try { const j = JSON.parse(t); for (const k of INFO_KEYS) delete j[k]; return JSON.stringify(j) } catch { return null } }
  const a = plain(before)
  return a === null || a !== plain(after)
}
