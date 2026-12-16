# base-engineering-cpi

CPI's functionality as a package: a task's actions on its layer, and the planning list's on CPI's main.

Continuous platform improvement's tools, the steps a task runs and the
planning list's, as handlers, a protocol each and a module each:
`cpi-task/<action>`, a task's, in `base-engineering-cpi-task`;
`cpi-plan/<action>`, the planning list's, in
`base-engineering-cpi-plan`; their shared code in
`base-engineering-cpi`, with the protocol `cpi`'s seven handlers, kept
as they are until `cpi-switch-over`. A clone of
`base-package-builder`: its generic layer as the builder package has
it, its specific layer its own.

## Links

- [test](test/)
- [test-reports](test-reports/)
- [handlers](handlers/)
- [modules](modules/)

## Usage

```sh
bare base-engineering-cpi.bundle cpi-task/<action> [args...] [--x=y] [--dry-run]
bare base-engineering-cpi.bundle cpi-plan/<action> [args...] [--x=y] [--dry-run]
bare base-engineering-cpi.bundle cpi/<action> [args...] [--at=<folder>]
```

The one answer; with `HAICC_BUILD` set, a standalone run, its `build`
flag checked (`base-docs-package`, "Handler mapping"). Each action, its
arguments and its answer: its module's `external/<action>/`.

## Protocols

- **`cpi-task`**, a task's, on its layer: `next`, `route`,
  `check`, `measure`, reading only; `log`, an entry appended; `open`,
  `commit`, `close`, the layer (`open` and `close` from CPI's
  checkout); `setup`, `update`, `update-base`,
  `test`, the workspace; `push`, `integrate`, `publish`, local's, the
  release.
- **`cpi-plan`**, the planning list's, on CPI's `main`: `next`, the
  tasks in progress, else the backlog's first, reading only; `add`,
  `take`, `pull`, `close`, the backlog and `wip/`; `sources`,
  `sources-list`, `sources-prune`, CPI's `sources/` and its list;
  `platform-state`, the Platform State Report.
- **`cpi`**, kept as it is: `cpi/next`, `cpi/list/route`,
  `cpi/list/check`, `cpi/measure`, `cpi/wip/take`, `cpi/wip/pull`,
  `cpi/wip/close`, `--at` the folder, the current one by default; CPI's
  scripts and pages run on it until `cpi-switch-over`.
- **Their own commits**: an action's commit its own work, a library
  call, no action of its own (`cpi-plan`'s the pages it wrote,
  `cpi-task/commit` the layer's every change; `push` and `integrate`
  in local's own copies); one action reaching another by
  request, `exec.run`, never a function call.
- **Dry runs**: `cpi-task/push`, `integrate`, `publish` and
  `cpi-plan/sources-list` declare one, their handlers'; any other
  action's the dispatcher's, the record said, nothing run.

## Duplication

Until `cpi-switch-over`, CPI run from the handlers, its scripts
retired:

- **CPI's scripts beside the handlers**: CPI runs on its `scripts/`;
  their functionality, and their `lib/`, the handlers' too.
- **`cpi` beside `cpi-task` and `cpi-plan`**: its handlers and every
  export the scripts use kept as they are; the new behaviour in new
  functions.
- **A known conflict** with `base-docs-hdlc`'s "One concern, one place":
  a fix made twice, in a script and its handler, in `cpi` and its
  successor.

## Package

- `main.js`: the dispatcher, the bundle's main, generated from the
  handler mapping and its tests' records.
- `handlers/`: its handler mapping, the protocols `cpi-task`,
  `cpi-plan` and `cpi`, a record each action.
- **What it carries**: its modules, `base-engineering-cpi`,
  `base-engineering-cpi-task` and `base-engineering-cpi-plan`, their
  principal; and the generic layer's modules, `base-package-builder`,
  `mrepo-base-info`, `pkgm-base-check`.
- **Two layers** (`base-package-builder`, "Builder and package"): the
  generic layer, as the builder package has it (`LICENSE`, `test/`'s
  pages, runner, sets and `test/generic/`, `test-reports/README.md`,
  the generic layer's modules); and its specific layer: `package.json`,
  this README, `handlers/`, its modules, its own test in
  `test/specific/`.
- No mrepo side: no `protocol.js`, no structure at deploy.
