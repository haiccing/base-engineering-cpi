# base-engineering-cpi

CPI's functionality as a package, through its entries: a task's next line, list, measure, and lines in wip/.

Continuous platform improvement's functionality, the tools a task runs
on, brought into a package an entry at a time, each a handler of its
module, `base-engineering-cpi`: `cpi/next`, the next line;
`cpi/list/commits`, `cpi/list/route`, `cpi/list/check`, the list
maintained; `cpi/measure`, a task's steps measured; `cpi/wip/take`,
`cpi/wip/pull`, `cpi/wip/close`, a task's lines in CPI's `wip/`. A
clone of `base-package-builder`, the base package: its generic layer as
the builder package has it, its specific layer its own.

## Links

- [test](test/)
- [test-reports](test-reports/)
- [handlers](handlers/)
- [modules](modules/)

## Usage

```sh
bare base-engineering-cpi.bundle cpi/next [--at=<folder>]
bare base-engineering-cpi.bundle cpi/list/commits [--at=<folder>]
bare base-engineering-cpi.bundle cpi/list/route [<line>...] [--route=<item>,...] [--item=<n>] [--title=<title>] [--at=<folder>]
bare base-engineering-cpi.bundle cpi/list/route --evaluate [--at=<folder>]
bare base-engineering-cpi.bundle cpi/list/check [--against=<file or revision>] [--at=<folder>]
bare base-engineering-cpi.bundle cpi/measure [--at=<folder>]
bare base-engineering-cpi.bundle cpi/wip/take <label> [--at=<CPI checkout>]
bare base-engineering-cpi.bundle cpi/wip/pull <label> <item> [--at=<CPI checkout>]
bare base-engineering-cpi.bundle cpi/wip/close <label> [--at=<CPI checkout>]
```

Run from a task's layer, or from CPI's main for `cpi/next` and
`cpi/wip/`; `--at` the
folder, the current one by default. The one answer; with `HAICC_BUILD`
set, a standalone run, its `build` flag checked (`base-docs-package`,
"Handler mapping"). What each does and answers: `base-engineering-cpi`,
its README.

## Package

- `main.js`: the dispatcher, the bundle's main, generated from the
  handler mapping and its tests' records.
- `handlers/`: its handler mapping, the protocol `cpi`'s actions, a
  record each.
- **What it carries**: its module, `base-engineering-cpi`, its
  principal; and the generic layer's modules, `base-package-builder`,
  `base-engineering-platform`, `mrepo-base-info`, `pkgm-base-check`.
- **Two layers** (`base-package-builder`, "Builder and package"): the
  generic layer, as the builder package has it (`LICENSE`, `test/`'s
  pages, runner, sets and `test/generic/`, `test-reports/README.md`,
  the generic layer's modules); and its specific layer: `package.json`,
  this README, `handlers/`, its module, its own test in
  `test/specific/`.
- No mrepo side: no `protocol.js`, no structure at deploy.
