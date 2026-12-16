# publish

A package released on its own, in its own repository: local's, with `gh`, the release.

From the layer's root, a run each package of the task, in push's order,
its `cpi-task/integrate` run just before (its build its own):
`base-docs-hdlc`, "Released on its own". No set released, no earlier
release read, `sources/` never brought up to date here.

## Its release

The commit released its `signoff.package`, read from the package's
repository itself, local's own copy (`base-engineering-cpi`'s
`lib/repos.js`, `copyOf`). Its release `r-<commit, 7>` on its
repository, target that commit, latest (`gh release create`), carrying:

- `<package>.bundle`, its bundle from `workspace/build/`;
- `<package>.json`, its manifest entry as the build wrote it, its
  `commit` the signed-off one;
- `addons.tar`, every addon the entry names;

as the build wrote them, not checked again, staged in a folder of its
own, removed after. A package with no bundle (no `modules/`), an
installer: its release alone, `haicc-install.sh` at the signed-off
commit. A release there with that tag: not made again, said.

Neither `signoff.integration` nor the report checked here:
integrate's and the pre-release's state, not this action's.

## Dry run

`--dry-run`, the record declaring it: `gh` asked whether the release is
there, what it would create said; nothing created.

## Signature

`publish(exec, { args, dryRun })`: requested as `cpi-task/publish
<org>/<package> [--dry-run]`, from the layer's root.

## Arguments

- `args`: the package, a package of the task.

## Returns

- `Released: <package>, r-<commit> on <package>, target <commit>,
  latest, carrying <assets>.`, logged at `info`.
- A dry run: `Dry run: <package>, its release r-<commit> would be
  created on <package>, target <commit>, latest, carrying <assets>;
  nothing created.`
- There already: `<package>: its release r-<commit> there already, at
  <commit>; nothing created.`

Attached: `publish` (`publish`), `{ package, commit, dryRun, repo,
tag, assets, there, done }`, an installer's with `installer` true.

## Errors

- No package, more than one; a flag.
- Not a task layer's root; not a package of the task.
- No `signoff.package` on its main (`cpi-task/push`).
- Neither `modules/` nor `haicc-install.sh`.
- Not in `workspace/build/` (`cpi-task/integrate`).
- `gh` failing, its stderr said; a copy not local's, or not clean.
