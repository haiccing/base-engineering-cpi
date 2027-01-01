# base-engineering-cpi-task

The handlers of the protocol `cpi/task`: a task's actions on its layer.

## Links

- [external](external/)
- [test](test/)

## Module

- **Its handlers**: one per action of `cpi/task`, each a function named for its action, exported by `index.js`.
- **The mapping**: the package's `handlers/mapping/mapping.json` joins each action to its handler here.
- **Shared code**: imported by name from `base-engineering-cpi`.
- **Each action its own**: no handler requests another action through `<protocol>/<action>`.
- **The log's actions refuse only the shape**: `log` refuses only an entry not of its shape, and `next`, `route` and `measure` read every entry placed.
- **No guard**: no handler checks another action's state, the sequence being the task leader's.
- **dry-run**: every handler implements it.
- **The rest CPI's scripts**: a task's other work, from opening its layer to its release, has no handler here until CPI runs on its handlers.
