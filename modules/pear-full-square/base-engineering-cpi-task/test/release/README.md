# test/release/

The tests of the release's actions: `push`, `integrate`, `publish`, `push-request`.

## Fixtures

- **Fixtures**: local's tree of scratch clones, a stand-in CPI and its layer, the builder, a deployed set and `gh` stand-ins; for `push-request`, a release built in the task, a bundle in `workspace/build/`, its package naming a base package, and the real builder's `bundle/module-push` and `bundle/base-push`.

## Tests

- **cpi/task/push**: its usage; not a package of the task, not a commit, not in the layer's history, no base, not a layer, thrown.
- **cpi/task/push**: a dry run, everything but the push: said, nothing pushed, each copy back to origin/main.
- **cpi/task/push**: the run: the additional repositories, code in one stopping it, nothing pushed, the package and its signoff.package; its modules apart, their repositories not pushed.
- **cpi/task/push**: again, each there already: nothing pushed, said; a dry run the same.
- **cpi/task/push**: --also-only, the additional repositories alone, no package.
- **cpi/task/push**: a main moved on thrown, named; nothing pushed, the copies clean.
- **cpi/task/integrate**: its usage; not a package of the task; no signoff.package on its main thrown.
- **cpi/task/integrate**: a dry run, the packages it would deploy, nothing run or written.
- **cpi/task/integrate**: a deployed set failing thrown, its output said, nothing signed off; the run, the workspace against its main not checked, the task's changed module not said moved on, one whose main moved from its recorded base said moved on, signoff.integration pushed; again, there already.
- **cpi/task/publish**: its usage; not a package; no build thrown; a dry run, nothing created; the run, no report checked, its assets; again, there already.
- **cpi/task/publish**: an installer, no modules/: haicc-install.sh at its signoff.package; no signoff.integration checked here.
- **cpi/task/push-request**: its usage; not a package of the task; no release built thrown.
- **cpi/task/push-request**: a dry run, the builder's dry runs: what it would send said, nothing written, committed or pushed.
- **cpi/task/push-request**: the run: the changed module and the base folders the release carries written into local's copies, each committed and pushed to its `main` under `<label>: push request, from <package>'s release <tag>, engineering-cpi task/<label> at <sha>`, the module the same and the base folder it does not carry left; again, its own push request there, the same.
- **cpi/task/push-request**: a module's repository moved on since the package took it thrown, named; nothing written.

## Left out

- **GitHub, its releases and the real gh**: `gh` is a stand-in, its calls recorded.
- **Local's real copies**: each is a scratch clone here.
- **The builder's own build and a deployed set**: tested by their own tests; the builder's push actions run here as they are.
- **A refused push's merge**: tested by `base-engineering-cpi`'s repos tests.
