# test/cpi-task/

The tests of the reading actions and `log`: `next`, `route`, `check`, `measure`, `log`.

## Fixtures

- **Fixtures**: stand-in layers, lines of a task's copy of the template.

## Tests

- **cpi/task/next**: the next line not yet logged, by its label, its action said, nothing written.
- **cpi/task/next**: a failure, its note and its `done` to follow, no evaluation asked; its `done` logged, the next line; a halt.
- **cpi/task/next**: an evaluation next, its outcome to log, the route's command `cpi/task/route`.
- **cpi/task/next**: not a task's layer, CPI's main or neither, thrown.
- **cpi/task/route**: a failure's evaluation printed, `A`; the route the failed line carries, after it; nothing written.
- **cpi/task/check**: well formed, its lines and its log's entries; a malformed line named.
- **cpi/task/measure**: a layer measured, per step, its runs from the tool log, a wait apart, nothing written; not a layer thrown.
- **cpi/task/log**: an entry appended, its event, label, by and note the arguments; the optional fields flags, typed; nothing before it rewritten.
- **cpi/task/log**: refused at its boundary, or by append's shape check, nothing written; not a task's layer; `with` on any entry; no `--signed-off`.
- **cpi/task/next**: a late entry for a line above placed on it, the next line from every entry; a review with a fix's `done` and no `signed-off`, its sign-off awaited; nothing written.
- **cpi/task/next**: after a failure, or after an evaluation's route, the route's lines reached down first: the failure's own note, the route hint kept.
- **cpi/task/route and cpi/task/measure**: on every entry placed, one whose label is no line counted for the step under way.
- **cpi/task/check**: each entry's shape checked itself, a bad one named by its line; the report, each case it detects a line, refusing nothing.
- **cpi/task/route, check and measure**: not a task's layer, CPI's main or neither, thrown as cpi/task/next.
- **cpi/task/log**: a `note` with a line's label and with any word, a `waiting`, each appended, the next line unchanged.
- **cpi/task/log**: open's `done`, `by` `task-creator`, appended.
- **cpi/task/log --dry-run**: the entry checked, nothing appended to the step log.
