# test/specific/principal/

The package's own test: its principal module loading from its `modules/`, its entries the dispatcher's records.

Its `index.js` imported by the path the package carries it at, as the
bundle packs it; the package's `main.js` imported, each entry asked for
as a dry run.

## What it checks

- **Loading**: the module loads; its entries, `ENTRIES`, a list.
- **Its entries**: `cpi/next`, `cpi/list/commits`, `cpi/list/route`,
  `cpi/list/check`, `cpi/measure`, `cpi/wip/take`, `cpi/wip/pull`,
  `cpi/wip/close`, each a record of the dispatcher, `build` true,
  `runtime` false, its handler a function the module exports.

## Not here

What each entry does: the module's own unit tests.
