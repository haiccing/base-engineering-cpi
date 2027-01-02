# test/engineering-cpi/atomic/principal-modules/

The package's principal modules tested: they load, and each of its actions reaches its handler.

## Tests

- **principal**: the principal modules loaded, the actions, their handlers and their dry runs.

## principal checks

- **Loading**: `base-engineering-cpi`, `base-engineering-cpi-task` and `base-engineering-cpi-plan` load from `modules/` as the bundle packs them.
- **The actions**: each `cpi/task` and `cpi/plan` action is an entry of the mapping, `build` true and `runtime` false.
- **Their handlers**: each entry's handler is a function its module exports.
- **Dry runs**: every action's dry run reaches its handler and runs nothing.

## principal tests

- its principal modules load from modules/: base-engineering-cpi, base-engineering-cpi-task and base-engineering-cpi-plan
- the actions: each cpi/task and cpi/plan action an entry of the mapping, build true and runtime false
- their handlers: each entry's handler a function its module exports
- dry runs: every action's dry run reaches its handler and runs nothing

## principal not here

- **What each action does**: the modules' own unit tests, `modules-units`.

## Known issues

- **Known issue**: a dry run is taken to have reached its handler when its answer is not `refused`, which `No such action` is not either, so a missing action can pass.
