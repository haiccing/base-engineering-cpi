# list/

The records of cpi/list/: a task's list maintained, the task leader's calls.

Each run standalone, `build` true, `runtime` false: `bare <bundle>
cpi/list/<action> [args...]`, its handler the module
`base-engineering-cpi`'s method of the action's last name.

## Records

| record | handler | input | output |
|---|---|---|---|
| `check.json` | `pear-full-square/base-engineering-cpi/check` | `folder` | `message` |
| `commits.json` | `pear-full-square/base-engineering-cpi/commits` | `folder` | `message` |
| `route.json` | `pear-full-square/base-engineering-cpi/route` | `route` | `message` |
