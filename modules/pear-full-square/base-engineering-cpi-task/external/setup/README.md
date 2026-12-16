# setup

A repository into the task's workspace: a package of the task, or an additional repository, its base recorded.

From the layer's root, a run each, in the plan's order; nothing
committed (the next commit line, `cpi-task/commit`). Its clone in a
folder of its own, removed after.

## A package

Cloned into `workspace/<org>/<name>`, as is but its `.git`, its commit
its base in `workspace/bases.json` (`base-engineering-cpi`'s
`lib/workspace.js`); the line ignoring the packages'
`modules/node_modules/` in the layer's `.gitignore`, once. Run again,
there with its base: nothing done, said, nothing copied or deleted.

## An additional repository

- **`--also`**: info only, CPI's and the own third-party repositories'
  code allowed; into `workspace/also/<org>/<name>`, without
  `modules/node_modules/` (CPI, its repository its `origin`'s, also
  without `sources/`), its base recorded; run again, nothing done. Not
  a package of the task, nor a module one carries.
- **`--new`**, with `--also`: a new repository (no commit yet, or to
  be, in place of the one there now), its copy the repository as it is,
  with its commits or empty, its base git's empty tree either way
  (`lib/repos.js`'s `EMPTY_TREE`; `engineering-cpi`'s
  `docs/execution/layers.md`, "Bases"); a repository with no commit,
  without it, thrown.

## Signature

`setup(exec, { args, flags })`: requested as `cpi-task/setup
<org>/<name> [--also [--new]]`, from the layer's root.

## Arguments

- `args`: the repository, `<org>/<name>`.
- `flags`: `also`, an additional repository; `new`, with `also`, a new
  repository.

## Returns

- `Set up: <org>/<name> into <folder>, its base <commit>; nothing
  committed.` (a new repository's base `git's empty tree`), logged at
  `info`.
- There already, with its base: `<org>/<name>: there already, its
  base <commit>; nothing done.`

Attached: `setup` (`setup`), `{ name, also, commit }`.

## Errors

- No name, more than one, not `<org>/<name>`; a flag but `--also` and
  `--new`, or one with a value; `--new` without `--also`.
- Not a task layer's root.
- `--also` of a package of the task or a module one carries (updated
  within the package).
- Its folder there with no base in `workspace/bases.json`.
- A repository with no commit, without `--new`: nothing set up.
- A git command failing, its stderr said.
