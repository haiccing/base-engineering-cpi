# base-engineering-cpi

CPI's shared code, imported by name by the modules of `cpi/task` and `cpi/plan`.

## Links

- [lib](lib/)
- [test](test/)

## Module

- **Shared code**: every function the handlers of `cpi/task` and `cpi/plan` share, exported by `index.js`.
- **What it reads**: a task's layer, CPI's `main` and its tasks' layers, CPI's `orgs.json` and `sources/`.
- **What it writes**: only what its callers ask it to write.
- **What CPI's scripts import**: reading the list, the step log and the tool log, appending to the step log, the report and the forms of a label and a step, from `index.js`.
- **Known issue**: CPI's `scripts/lib/` carries part of the same library until CPI runs on the handlers alone.
