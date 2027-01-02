# base-engineering-cpi

CPI's functionality as a package: a task's actions on its layer, and the planning list's on CPI's `main`.

## Links

- [protocols](protocols/): This package's protocols, a folder per context, an action's folder its page and its record, `action.json`.
- [handlers](handlers/): A structural component, the builder's: a package's actions joined to their handlers.
- [modules](modules/): The package's code: its modules and the third-party code they use.
- [test](test/): A structural component, the builder's: the package's tests, a folder per package, each its bags and its composites.
- [test-reports](test-reports/): A structural component, the builder's: the proof of how the package's tests ran, its release's in full.
- [example](example/): Examples, a folder each, each a structure unit, the collection itself not a unit.
- [howto](howto/): How each pattern of the base family is implemented: a how-to a pattern, its steps as typed commands.
- [mrepo](mrepo/): The mrepo: what a package lays in, by layers, and what each layer holds and does when it runs.
- [name](name/): A further unit, named by its URI part name, with the same structure as the package.
- [dispatcher](dispatcher/): The dispatcher's code: a package's `main.js`, the same in every package.

## Usage

- **A task's action**: `bare base-engineering-cpi.bundle cpi/task/<action> [args...] [--x=y]`.
- **The planning list's action**: `bare base-engineering-cpi.bundle cpi/plan/<action> [args...] [--x=y]`.
- **dry-run**: every action takes `--dry-run`, doing everything but what writes or runs.
- **A standalone run**: with `HAICC_BUILD` set, an action runs only when its mapping entry's `build` holds.

## Package

- **Protocols**: `cpi/task` and `cpi/plan`, under the base context `cpi`, described in `protocols/`.
- **The mapping**: `handlers/` maps each action to its handler.
- **The dispatcher**: `main.js`, the bundle's main, the builder's, the same in every package.
- **Its modules**: `base-engineering-cpi`, `base-engineering-cpi-task` and `base-engineering-cpi-plan`, its principal modules.
- **What it carries**: its three modules, and the builder's and those they all use, listed in `modules/`.
- **Third-party code**: `modules/node_modules/`, present in the bundle only.
- **Its base**: `haiccing/base-package-builder`.
- **Its folders**: declared owned within the builder's: `protocols/cpi/`, `test/engineering-cpi/`, `test-reports/full/` and `test-reports/engineering-cpi/`.
- **A task's other work**: from opening its layer to its release, CPI's scripts', no action here until CPI runs on its handlers.
- **No mrepo side**: no `protocol.js`, no structure at deploy.
- **Known issue**: CPI's planning scripts and the handlers of `cpi/plan` carry the same functionality until CPI runs on the handlers alone.
- **Known issue**: `lib/steps.js` of its module `base-engineering-cpi` still reads the label `commit` as a commit line, in the walk's report and in a route, which no list has any more.
- **Known issue**: the builder's specification folders, `example/`, `howto/`, `mrepo/` and `name/`, come in from its base by update and are not the package's own (`builder-layout`).
