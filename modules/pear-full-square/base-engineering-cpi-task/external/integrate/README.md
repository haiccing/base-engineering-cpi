# integrate

A pushed package integrated: the packages including it deployed and tested, then its signoff.integration; local's.

From the layer's root, after the push, a run each package of the task,
in push's order; `workspace/build/` rebuilt by each run, the package's
own build: run again just before its `cpi-task/publish`. `sources/` as
it is, never brought up to date here.

## Its main

The commit push pushed, its `signoff.package`, read from the package's
repository itself: local's own copy (`base-engineering-cpi`'s
`lib/repos.js`, `copyOf`, synced with GitHub). Its `signoff.integration`
for that commit there already: nothing done, said.

## Integrated

- **The packages including it**: the active packages of its
  organisation in `sources/code/` whose list names it, but itself; each
  with or without a deployed set (`test/deployed`).
- **Its build**: `workspace/build/` seeded from `sources/release/` with
  the packages in their lists and its own; then its pre-release
  (`lib/prerelease.js`, the workspace its root, as package-test ran it),
  the builder's output at `debug`. A package with no bundle (no
  `modules/`, an installer): none.
- **Moved on**: each carried module whose repository's `main` in
  `sources/code/` differs from the package's copy, said, not built in.
- **Each deployed set** run from `workspace/build/`, its last line kept,
  its output at `debug`; one failing thrown, its output said in the
  error, nothing signed off. An
  empty set not by accident: said, signed off.
- **Its sign-off**: `signoff.integration`, `{ date, commit }`, written
  into the package's repository, committed `<label>:
  signoff.integration, <commit>`, pushed.

The workspace against its main not checked here: push's and
package-test's state, not this action's.

## Dry run

`--dry-run`, the record declaring it: the packages it would deploy,
each with whether it has a deployed set, how many would run; nothing run
or written.

## Signature

`integrate(exec, { args, dryRun })`: requested as `cpi-task/integrate
<org>/<package> [--dry-run]`, from the layer's root.

## Arguments

- `args`: the package, a package of the task.

## Returns

- `Integrated: <package> at <commit>, pre-released, content <hash>; <n>
  packages deployed, <k> sets passed[, <packages> with none][; moved
  on, not built in: <modules>]; signoff.integration pushed, <commit>.`,
  logged at `info`; a module moved on also at `warn`.
- A dry run: `Dry run: <package> at <commit>: <n> packages to deploy
  (...), <k> sets to run; nothing run or written.`
- There already: `<package>: integrated already at <commit>, its
  signoff.integration there; nothing done.`

Attached: `integrate` (`integrate`), `{ package, commit, pre, results,
none, movedOn, empty, ok, signoff }`; a dry run's `{ package, commit,
dryRun, affected, willRun }`; there already, `{ package, commit,
already }`.

## Errors

- No package, more than one; a flag.
- Not a task layer's root; not a package of the task.
- No `signoff.package` on its main (`cpi-task/push`).
- A package its lists name not in `sources/release/`; the builder not
  in `sources/code/`; the pre-release failing.
- A deployed set failing, named with its last line and its output;
  nothing signed off.
- A copy with local changes, not on `main` or with commits not on
  GitHub; not local's tree; the push refused after a merge.
