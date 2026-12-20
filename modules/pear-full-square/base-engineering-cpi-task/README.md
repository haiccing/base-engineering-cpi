# base-engineering-cpi-task

The handlers of the protocol `cpi/task`: a task's actions on its layer.

## Links

- [external](external/)
- [test](test/)

## Module

- **Its handlers**: one per action of `cpi/task`, each a function named for its action, exported by `index.js`.
- **The mapping**: the package's `handlers/mapping/mapping.json` joins each action to its handler here.
- **Shared code**: imported by name from `base-engineering-cpi`, and the builder's handlers from `base-package-builder`, called as code.
- **Each action its own**: no handler requests another action through `<protocol>/<action>`; it may call another handler's code directly, `commit` appending its own `done`.
- **Its own commits**: an action's commit is a library call, `push`'s, `push-request`'s and `integrate`'s in local's own copies.
- **The info-only check**: at `push` alone, not at `commit` nor `test`; an additional repository's code stops the push, the own third-party repositories' and the builder package's apart.
- **The log's actions refuse only the shape**: `log` refuses only an entry not of its shape, `commit` refuses nothing, and `next`, `route` and `measure` read every entry placed.
- **No guard**: no handler checks another action's state, the sequence being the task leader's.
- **dry-run**: every handler implements it.
- **Known issue**: CPI's scripts carry the same work until CPI runs on the handlers alone.
