# next

CPI's main, reading only: each task in progress and its next line; none, the backlog's first.

Each task in progress, a top-level line of `wip/` (the lines pulled in
beneath it aside), its layer's list and log read from
`origin/task/<label>`, as fetched, its next line said as a task's
(`cpi-task/next`'s, its commands `cpi-task/route`): an entry the walk
cannot place, out of order, not a problem, the next line said from the
entries placed, the unplaced reported beside it and warned, `<label>:
out of order, not placed: entry <k> (<event> <step>), ...; the
digest's.`. Nothing written, nothing fetched, nothing run.

## Signature

`next(exec, { flags })`: requested as `cpi-plan/next [--at=<CPI checkout>]`.

## Arguments

- `flags`: `at`, CPI's main checkout (`wip/README.md`,
  `backlog/README.md`), the current folder by default.

## Returns

- `In progress: <n> tasks.`, then a line a task, `<label>:
  origin/task/<label> as fetched, <short hash> of <date>:` and its next
  line said, or `not read, <why>`.
- None in progress: `Nothing in progress; the backlog's first: <label>:
  <text>`, or `Nothing in progress, the backlog empty.`

Attached: `tasks` (`tasks`), a task each, `{ label, ref, commit, date,
said, next, unplaced }`, `unplaced` the entries not placed, `[{ entry,
event, step, note }]`, `[]` when none, or `{ label, problem }`; or `backlog` (`line`), `{ label,
text }` or `null`. What it said logged at `info`, its first line.

## Errors

- The folder not CPI's main: no `wip/README.md`.
- No `backlog/README.md`; the pages not valid, read through the one
  validator (`base-engineering-cpi`'s `readPages`), each problem said,
  by page and line.
