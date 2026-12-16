# test/

The tests of base-engineering-cpi-task, a section per file, each test by its name.

On fixtures the tests make, never CPI's own: stand-in layers
(`cpi-task.test.js`), a stand-in CPI with bare remotes and its layer a
worktree, GitHub's URLs read as bare repositories, local's tree of
scratch clones, the builder, a deployed set and `gh` stand-ins; every
scratch folder removed after. Left out and why,
each file's section: GitHub and its releases, local's real copies, the
builder's own build, each tested where it is.

## `cpi-task.test.js`

- cpi-task/next: the next line not yet logged, by its label, its action said, nothing written
- cpi-task/next: a failure, its evaluation to add; a halt; the command named cpi-task's
- cpi-task/next: an evaluation next, its outcome to log, the route's command cpi-task's
- cpi-task/next: not a task's layer, CPI's main or neither, thrown
- cpi-task/route: a failure's evaluation printed; the route the failed line carries, after it; nothing written
- cpi-task/check: well formed, its lines and its log's entries; a malformed line named
- cpi-task/measure: a layer measured, per step, nothing written; not a layer thrown
- cpi-task/log: an entry appended, its event, label, by and note the arguments; the optional fields flags, typed; nothing before it rewritten
- cpi-task/log: refused at its boundary, or by append's shape check, nothing written; not a task's layer
- cpi-task/next: an entry out of order never stopping it: the next line from the placed entries, the unplaced reported beside it, warned; nothing written
- cpi-task/next: an entry out of order after a failure, or after an evaluation's route, the answer from the placed entries: the failure's own note, the route hint kept
- cpi-task/route and cpi-task/measure: on the entries placed, one out of order passed over; measure saying it left out
- cpi-task/check: each entry's shape checked itself, a bad one named by its line; an entry out of order not judged
- cpi-task/route, check and measure: not a task's layer, CPI's main or neither, thrown as cpi-task/next

## `layer.test.js`

On a stand-in CPI, a git checkout whose origin is a bare repository in a
scratch folder (its `model-task/`, its third-party list empty, an
additional repository's clone in `sources/code/`), and its layer,
`task/x`, opened by `cpi-task/open` and checked out as a worktree of it;
`cpi-task/commit`'s request to `cpi-task/log` stood in by the test's
`exec.run`, the handler itself called (the dispatcher's `exec.run` the
package's, run through its `main.js`). Left out: GitHub, the real
remotes, a cloud session's git proxy refusing `close`'s deletion
(local's runs alone).

- cpi-task/open: the layer from main's model-task/, its log empty, pushed; the checkout left as it was, its folder removed
- cpi-task/open: there already, thrown, nothing pushed; a malformed label refused
- the layer set up: a worktree of CPI's checkout, the additional repository's copy at its base
- cpi-task/commit: its usage; not a layer's root thrown; no message thrown, nothing written
- cpi-task/commit: no commit line next, a note given: what is new committed, its message, pushed, nothing appended
- cpi-task/commit: a commit line next, its done a request to cpi-task/log, signedOff the walk's, Step <labels>: <note>, pushed; again nothing appended
- cpi-task/commit: a sign-off awaited, no note thrown; signed off, its commit line signed off
- cpi-task/commit: code in an additional repository thrown, nothing appended, nothing committed; info passing
- cpi-task/commit: an entry out of order passed over, the commit from the entries placed
- cpi-task/commit: a note beginning with -- it would pass on to cpi-task/log refused, said, nothing written
- cpi-task/commit: a refused push stopped, nothing forced, the commit kept; brought together by hand, again the push alone
- cpi-task/close: the layer deleted, nothing it carries checked; not there, said; a malformed label refused

## `workspace.test.js`

On a stand-in CPI, a git checkout whose origin is a bare repository in a
scratch folder (its third-party list empty; its `sources/`: an
additional repository's clone in `code/`, a root of the builder, its
`node_modules/` empty, a release of the packages' organisation), and its
layer, `task/x`, a worktree of it; every repository a scratch one,
GitHub's URLs read as a folder of bare repositories (git's
`url.<base>.insteadOf`); the builder a stand-in, its `package-test.js`
writing a report, the handlers' folders in a scratch `TMPDIR`, none
left. Left out: GitHub, the builder's own build (its own tests), the
third-party code (CPI's list empty), local's own copies (`baseRepo`'s
cloud side alone).

- cpi-task/setup: its usage; not a layer's root thrown
- cpi-task/setup: both packages, a run each, their bases recorded, the ignore line once
- cpi-task/setup: --also; a module a package carries refused; an empty repository without --new thrown; --also --new, the empty tree its base; again nothing
- cpi-task/setup: a package again, there with its base: nothing done, its modules/node_modules/ as it was
- cpi-task/update: its usage; not a package of the task set up, absent, mistyped or additional, --bases too; a LICENSE-only package without modules, nothing; the builder moved on, replaced, its base its main, movedOn removed
- cpi-task/update: moved on with other test files thrown, nothing replaced
- cpi-task/update: --bases on a package made in the task, its principal recorded, the shared module's base kept; again nothing
- cpi-task/test: its usage; not a package of the task; a shared module's copies unequal refused, named
- cpi-task/test: each package, its totals; no info check; a unit failing thrown, its totals said
- cpi-task/update-base: its usage; neither a package nor an additional one, no base, thrown
- cpi-task/update-base: at its base, nothing; main moved on, the copy brought up, its base its main, no info check; a conflict thrown, nothing written

## `release.test.js`

On local's ground made of scratch folders: a tree, `<tree>/<org>/<name>`,
a stand-in CPI in it at `<tree>/<its repository>` (its third-party list
one GitHub entry; its `sources/`: a root of the builder, the packages'
clones with their lists, one with a deployed set, a release of their
organisation), its layer, `task/x`, a worktree of it; each repository's
copy in the tree, a clone of its origin, a bare repository in a scratch
folder. The builder a stand-in, its `package-test.js` writing a report;
the deployed set a stand-in, failing while a marker file is there; `gh`
a stand-in first on `PATH`, its calls recorded, a release a marker file,
the assets it is given kept; the handlers' folders in a scratch
`TMPDIR`, none left. Left out: GitHub, its releases and the real `gh`,
local's real copies (each a scratch clone here), the builder's own build
and a bundle's deployed set (their own tests), a refused push's merge
(`base-engineering-cpi`'s `repos.test.js`).

- cpi-task/push: its usage; not a package of the task, not a commit, not in the layer's history, no base, not a layer, thrown
- cpi-task/push: a dry run, everything but the push: said, nothing pushed, each copy back to origin/main
- cpi-task/push: the run: the modules, the additional repositories, no info check here, the package and its signoff.package
- cpi-task/push: again, each there already: nothing pushed, said; a dry run the same
- cpi-task/push: --also-only, the additional repositories alone, no package
- cpi-task/push: a non-principal module's code thrown; a main moved on thrown, named; nothing pushed, the copies clean
- cpi-task/integrate: its usage; not a package of the task; no signoff.package on its main thrown
- cpi-task/integrate: a dry run, the packages it would deploy, nothing run or written
- cpi-task/integrate: a deployed set failing thrown, its output said, nothing signed off; the run, the workspace against its main not checked, signoff.integration pushed; again, there already
- cpi-task/publish: its usage; not a package; no build thrown; a dry run, nothing created; the run, no report checked, its assets; again, there already
- cpi-task/publish: an installer, no modules/: haicc-install.sh at its signoff.package; no signoff.integration checked here
