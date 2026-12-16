# update

A package's moved-on modules brought in as is, each module's base recorded.

From the layer's root, each package of the task a run, in the plan's
order; nothing committed (the next commit line, `cpi-task/commit`). The
clones in a folder of their own, removed after.

## Compared and replaced

Each module copy the package carries compared with its repository's
`main` as is (`base-engineering-cpi`'s `lib/modules.js`, `same`: what is
not the repository's left out); a moved-on one replaced whole by its
repository, as is but its `.git`; each module's commit its base in
`workspace/bases.json`, the one its copy now is, a module two packages
carry recorded once; the package's `movedOn` removed. A package without
`modules/` (a new package's repository, empty but its `LICENSE`):
nothing.

- **Other test files**: a moved-on module whose test files differ,
  thrown, nothing replaced: a new task first (its dependencies not
  compared: the third-party code CPI's list's, each at its latest).
- **`--bases`**, a package made in the task: its modules' bases
  recorded, nothing compared or replaced: a module without one, its
  repository's `main` (its new principal's); one with one kept (a
  module another package of the task carries).

## Signature

`update(exec, { args, flags })`: requested as `cpi-task/update
<org>/<package> [--bases]`, from the layer's root.

## Arguments

- `args`: the package, a package of the task, `<org>/<package>`.
- `flags`: `bases`, the bases alone.

## Returns

- `<org>/<package>: moved on, replaced: <module> <commit>, ...; each
  module's base recorded, movedOn removed; nothing committed.` (or `no
  module moved on`), logged at `info`.
- `--bases`: `<org>/<package>: its modules' bases: recorded, <module>
  <commit>, ...; kept, <module>, ...; nothing compared or replaced,
  nothing committed.`
- No modules: `<org>/<package>: no modules, nothing to update.`

Attached: `update` (`update`), `{ package, moved, noteRemoved }`, `{
package, recorded, kept }` with `--bases`, or `{ package, modules: 0,
moved: [] }`.

## Errors

- No package, more than one, not `<org>/<package>`; a flag but
  `--bases`, or one with a value.
- Not a task layer's root.
- Not a package of the task set up (`workspace/<org>/<package>`, its
  base in `workspace/bases.json`; `base-engineering-cpi`'s
  `lib/workspace.js`, `isSetUp`): mistyped or absent, an additional
  repository, nothing done.
- A moved-on module with other test files: named with its commit,
  nothing replaced.
- A git command failing, its stderr said.
