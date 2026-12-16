# base-engineering-cpi-task

The protocol cpi-task's handlers, entries of the package base-engineering-cpi: a task's actions on its layer.

Its package, `haiccing/base-engineering-cpi`, invokes them through its
records, `handlers/cpi-task/`, each a handler exported here by
`index.js`, `ENTRIES` naming them, its function the action's name (its
camelCase where hyphenated): `next`, `route`, `check`, `measure`,
reading only; `log`, an entry appended; `open`, `commit`, `close`, the
layer; `setup`, `update`, `update-base`, `test`, the workspace; `push`,
`integrate`, `publish`, local's, the release. The shared code
`base-engineering-cpi`'s, imported by its name; what the reads say, its
README ("List and log", "The next line", "The list's maintenance",
"The steps measured").

## Links

- [external](external/)
- [test](test/)

## Design

- **One action reaching another, by request**: `exec.run(words)`, the
  dispatcher's, never a function call: `commit`'s `done` a request to
  `cpi-task/log`, its entries under `commit`'s
  (`cpi-task.commit.cpi-task/log.<event>`).
- **A commit an action's own work**: `commit`'s a library call
  (`base-engineering-cpi`'s `lib/run.js`), no action of its own;
  `push`'s and `integrate`'s in local's own copies (`lib/repos.js`).
- **The log**: written through `log` alone, its shape checked once, at
  `append`; read unchecked, `check` checking it; an entry out of order
  never stops `next`, `route`, `measure` or `commit`, each on the
  entries placed, one out of order passed over (`next` and `measure`
  saying it).
- **The info-only check once**, at `commit`, where a change enters the
  layer's history; not in `test`, `update-base` or `push`.
- **No guard**: no action checks another's state, the sequence the task
  leader's; one fails only where its work cannot be done (a missing
  base), said.
- **Dry runs**: `push`, `integrate`, `publish` their own, `dryRun` in
  the form; any other's the dispatcher's, nothing run.
- **Beside `cpi` and CPI's scripts** until `cpi-switch-over`: `cpi`'s
  `next`, `list/route`, `list/check`, `measure`, and CPI's scripts a
  task runs, the same work; a known conflict, a fix made twice (the
  package's README, "Duplication").

## Tests

- `brittle-bare test/*.test.js` (Bare installed): on stand-in layers
  made by the tests, and a stand-in CPI with a bare origin and its
  layer (`base-engineering-cpi`'s `test/stand-in.js`), GitHub's URLs
  read as bare repositories in a scratch folder, local's copies in a
  scratch tree, `gh` a stand-in; each test by its name in
  [test/](test/).
