# push

A package's signed-off change pushed into its repositories: local's, the push.

From the layer's root, a run each package of the task, in the plan's
order, a changed module's principal package first; the additional
repositories with the first, found there already by the others. Each
repository written in local's own copy (`base-engineering-cpi`'s
`lib/repos.js`: synced with GitHub, the change applied, committed,
pushed), never a scratch clone nor `sources/`; its folders of its own
removed after.

## Checked first

Everything before anything is pushed, each copy at the signed-off
commit against its base in `workspace/bases.json`:

- **Each module the package carries**: its copy against its
  repository's `main`, as is (`lib/modules.js`): the same, or unchanged
  from its base, skipped; else code only in the package's principal
  modules, info in any, its `main` its base.
- **Each additional repository changed**: its `main` its base, or the
  change there already (a rerun); one with no commit as at its base,
  git's empty tree, local's copy an empty clone.
- **The package**: its `main` its base, or this task's
  `signoff.package` there already (a rerun).

A `main` moved on from its base thrown, named (`cpi-task/update-base`;
a module, `cpi-task/update`); a repository with no base thrown, the
work cannot be done without it. The info check not here:
`cpi-task/commit`'s, its one place.

## Pushed

Each changed module's copy written over its repository as is (its
tracked files replaced; what local's copy ignores left), committed,
pushed; each additional repository's change, its diff from its base
(`modules/node_modules/` left out), applied, committed `<label>: info,
...` (but one whose code may change: CPI, an own third-party
repository), pushed; the package's change applied, then its
`signoff.package` naming its pushed commit, its date the signed-off
commit's. A change there already, a rerun, found there, nothing pushed.

## Dry run

`--dry-run`, the record declaring it: everything but the push, each
copy then back to `origin/main` (with no commit on GitHub, empty
again); what would be pushed said.

## Signature

`push(exec, { args, flags, dryRun })`: requested as `cpi-task/push
<org>/<package> <signed-off commit> [--dry-run]`, or `cpi-task/push
--also-only <signed-off commit> [--dry-run]` (no package, the additional
repositories alone).

## Arguments

- `args`: the package, a package of the task; the signed-off commit,
  in the layer's history (the last commit line's).
- `flags`: `--also-only`, no package.

## Returns

- `Pushed: <package>, signed off at <commit>: <n> modules (...); <m>
  additional repositories (...); <package> at <commit>, its
  signoff.package <commit>.`, logged at `info`.
- A dry run: `Dry run: <package>, signed off at <commit>: would push
  ...; each copy back to origin/main, nothing pushed.`
- A rerun: each there already, said.

Attached: `push` (`push`), `{ package, signed, dryRun, modules: [{
module, commit }], also: [{ repo, commit, already }], pushed, diff }`.

## Errors

- No arguments, one too many or too few; not `<org>/<package>`; a flag
  but `--also-only`, or it with a value.
- Not a task layer's root; not a package of the task; not a commit, or
  not in the layer's history; no base.
- Code changed in a module not the package's principal, named.
- A `main` moved on from its base, named, the action bringing it up.
- A copy with local changes, not on `main` or with commits not on
  GitHub (`lib/repos.js`); not local's tree.
- A push refused after a merge; a git command failing, its stderr said.
