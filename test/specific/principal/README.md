# test/specific/principal/

The package's own test: its principal modules loading from its `modules/`, their entries the dispatcher's records.

Each module's `index.js` imported by the path the package carries it
at, as the bundle packs it; the package's `main.js` imported, each entry
asked for as a dry run.

## What it checks

- **Loading**: `base-engineering-cpi`, `base-engineering-cpi-task` and
  `base-engineering-cpi-plan` load; each its entries, `ENTRIES`, a list.
- **Their entries**: `cpi/next`, `cpi/list/route`, `cpi/list/check`,
  `cpi/measure`, `cpi/wip/take`, `cpi/wip/pull`, `cpi/wip/close`
  (`base-engineering-cpi`); `cpi-task/next`, `cpi-task/route`,
  `cpi-task/check`, `cpi-task/measure`, `cpi-task/log`,
  `cpi-task/open`, `cpi-task/commit`, `cpi-task/close`,
  `cpi-task/setup`, `cpi-task/update`, `cpi-task/update-base`,
  `cpi-task/test`, `cpi-task/push`, `cpi-task/integrate`,
  `cpi-task/publish` (`base-engineering-cpi-task`);
  `cpi-plan/next`, `cpi-plan/add`, `cpi-plan/take`, `cpi-plan/pull`,
  `cpi-plan/close`, `cpi-plan/sources`, `cpi-plan/sources-list`,
  `cpi-plan/sources-prune`, `cpi-plan/platform-state`
  (`base-engineering-cpi-plan`): each a record of the dispatcher,
  `build` true, `runtime` false, its handler a function its module
  exports.
- **A record declaring `dryRun`** (`cpi-task/push`,
  `cpi-task/integrate`, `cpi-task/publish`, `cpi-plan/sources-list`):
  its dry run its handler's, refused by the handler's own usage (no
  argument given, or no message), nothing run; the record read from
  `handlers/`.

## Not here

What each entry does: the modules' own unit tests.
