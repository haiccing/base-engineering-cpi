# cpi/

The protocol cpi's records: CPI's functionality on a task's layer and on CPI's main.

Each run standalone, `build` true, and not the platform's, `runtime`
false: `bare <bundle> cpi/<action> [args...]`. Each handler is the
module `base-engineering-cpi`'s method of the action's last name. Kept
as they are until `cpi-switch-over`, CPI's scripts and pages running on
them; `cpi-task` and `cpi-plan` their successors.

## Links

- [list](list/)
- [wip](wip/)

## Records

| record | handler | input | output |
|---|---|---|---|
| `measure.json` | `pear-full-square/base-engineering-cpi/measure` | `folder` | `message` |
| `next.json` | `pear-full-square/base-engineering-cpi/next` | `folder` | `message` |
