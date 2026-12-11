# wip/

The records of cpi/wip/: a task's lines in a CPI checkout's `wip/`, the task leader's calls on `main`.

Each run standalone, `build` true, `runtime` false: `bare <bundle>
cpi/wip/<action> [args...]`, its handler the module
`base-engineering-cpi`'s method of the action's last name. Each edits
the checkout's files only, the task leader committing.

## Records

| record | handler | input | output |
|---|---|---|---|
| `close.json` | `pear-full-square/base-engineering-cpi/close` | `label` | `message` |
| `pull.json` | `pear-full-square/base-engineering-cpi/pull` | `pull` | `message` |
| `take.json` | `pear-full-square/base-engineering-cpi/take` | `label` | `message` |
