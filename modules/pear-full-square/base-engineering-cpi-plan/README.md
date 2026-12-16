# base-engineering-cpi-plan

The protocol cpi-plan's handlers, entries of the package base-engineering-cpi: the planning list's actions on main.

Its package, `haiccing/base-engineering-cpi`, invokes them through its
records, `handlers/cpi-plan/`, each a handler exported here by
`index.js`, `ENTRIES` naming them, its function the action's name (its
camelCase where hyphenated): `next`, the tasks in progress and their
next line, else the backlog's first, reading only; `add`, `take`,
`pull`, `close`, the backlog and `wip/`; `sources`, `sources-list`,
`sources-prune`, CPI's `sources/` and its list; `platform-state`, the
Platform State Report. The shared code `base-engineering-cpi`'s,
imported by its name; what the pages hold, its README ("The next
line", "Pulling in").

## Links

- [external](external/)
- [test](test/)

## Design

- **On CPI's `main`**: CPI found from the working directory, its
  checkout or a layer's worktree's (`base-engineering-cpi`'s
  `lib/cpi.js`); its organisations from `orgs.json` alone (`orgsWith`).
- **The pages validated once**: the backlog and `wip/` read through one
  validator (`readPages`), each action's arguments checked against
  them, none leaving them invalid.
- **Their own commit**: `add`, `take`, `pull`, `close` and
  `sources-list` commit the pages they wrote alone, the message given
  (`close`'s the task's summary), and push them to origin's `main`, a
  library call (`lib/run.js`); a refused push stopped, nothing forced;
  run again, what a failed commit left committed, then the push alone.
- **A task's commands `cpi-task`'s**: `next` names a task's failure
  `cpi-task/route --evaluate`; a task's log out of order not a problem,
  its next line from the entries placed, the unplaced reported.
- **No guard**: no action checks another's state, the sequence the task
  leader's; one fails only where its work cannot be done, said.
- **Dry runs**: `sources-list` its own, `dryRun` in the form; any
  other's the dispatcher's, nothing run.
- **Beside `cpi` and CPI's scripts** until `cpi-switch-over`: `cpi/next`
  on main, `cpi/wip/take`, `pull`, `close`, and CPI's planning scripts,
  the same work; a known conflict, a fix made twice (the package's
  README, "Duplication").

## Tests

- `brittle-bare test/*.test.js` (Bare installed): on a stand-in main
  and stand-in checkouts made by the tests (`base-engineering-cpi`'s
  `test/stand-in.js`); each test by its name in [test/](test/).
