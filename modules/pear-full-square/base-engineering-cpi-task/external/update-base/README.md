# update-base

A base brought up: a repository's `main` moved on from its base, the layer's copy brought up to date.

From the layer's root; a package's copy (`workspace/<org>/<name>`) or an
additional repository's (`workspace/also/<org>/<name>`); a module a
package carries is `cpi-task/update`'s. Nothing committed (the next
commit line, `cpi-task/commit`).

## Brought up

Its `main` fetched in the repository holding its base
(`base-engineering-cpi`'s `lib/info.js`, `baseRepo`: cloud,
`sources/code/<org>/<name>`, CPI its own checkout; local, its own copy);
`main`'s diff from the base (`modules/node_modules/` left out), written
straight to its file in a folder of its own, removed after, applied to
the copy, checked first: a conflict thrown, nothing written; then its
base in `workspace/bases.json` its `main` (`engineering-cpi`'s
`docs/execution/layers.md`, "Bases"). No base recorded: thrown, the work
cannot be done without it. The info check not here: `cpi-task/commit`'s,
its one place.

## Signature

`updateBase(exec, { args })`: requested as `cpi-task/update-base
<org>/<name>`, from the layer's root.

## Arguments

- `args`: the repository, `<org>/<name>`.

## Returns

- `Brought up: <folder>, from <base> to its main, <commit>, <n> files;
  its base recorded; nothing committed.`, logged at `info`.
- Its `main` at its base: `<org>/<name>: its main at its base, <base>;
  nothing done.`

Attached: `base` (`base`), `{ repo, from, to, moved, files }`, or `{
repo, base, moved }`, `moved` false.

## Errors

- No name, more than one, not `<org>/<name>`; a flag.
- Not a task layer's root.
- Neither a package nor an additional repository in `workspace/`.
- No base in `workspace/bases.json`: the work cannot be done without
  it.
- No repository holding its base (cloud, not in `sources/code/`).
- `main`'s change conflicting with the copy: nothing written.
- A git command failing, its stderr said.
