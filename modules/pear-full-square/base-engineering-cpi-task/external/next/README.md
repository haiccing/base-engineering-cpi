# next

A task's layer's next line, reading only: the next line of its list not yet logged, its action said.

Its list and its log walked together (`base-engineering-cpi`'s `lib/steps.js`), its answer where
the list stands, the position's state (`base-engineering-cpi`'s README, "The next
line"); the commands it names the protocol's, `cpi-task/route`.
Nothing written, nothing run: the task leader runs the line.

## Signature

`next(exec, { flags })`: requested as `cpi-task/next [--at=<folder>]`.

## Arguments

- `flags`: `at`, the layer's root, the current folder by default.

## Returns

What it found, said:

- `Next: <line> [<directive> <side>]: <what>; its action <action>.`
- `Awaiting: <line>, done, its sign-off awaited (the reviewer).`
- A failure the position's, no evaluation after it: `Evaluate the
  failure of <line> (<note>): its evaluation to add, cpi-task/route
  --evaluate; then resume, route or halt, ...`; no line to run.
- An evaluation's `halt` the position's, no new evaluation after
  it: `Halted at <line>: nothing to run; the halt lifted by a new
  evaluation added after it, cpi-task/route --evaluate, ...`.
- An evaluation the position's (failed or halted) naming no line above
  it: `Nothing to evaluate: <line> names no line above it; ...`; no line
  to run.
- An evaluation next: its line said, then `Its entry done with its
  outcome, resume, route, halt; ...`.
- `The list's end: <line>, the last line logged.`

`<line>` as the log names it, its label with its pointer (`evaluate
push`, `commit`). Attached: `next` (`line`), the line, `{ position,
step, directive, side, label, what, action, awaiting, last }`, `step`
the log's step for it, or `{ evaluate, command, last }`, `{ halted,
command, last }`, `{ unnamed, last }`. What it said logged at `info`.

## Out of order

An entry the walk cannot place (naming no line at or below the position
where it falls) never stops it, the log append only, the entry there for
good: the next line said from the entries placed, the unplaced reported
beside it, attached, `unplaced` (`entries`), `[{ entry, event, step,
note }]`, `entry` its line in the log, and warned, `Out of order, not
placed: entry <k> (<event> <step>), ...; the digest's.`; the
out-of-order log the digest's.

## Errors

- The folder not a task's layer: no `steps.md`.
- A list not of the format, or a log line not JSON: the entries'
  shape checked at `append` and by `cpi-task/check`, not again here.
