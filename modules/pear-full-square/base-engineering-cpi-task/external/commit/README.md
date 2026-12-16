# commit

A commit line: what came before it committed, from the layer's root, and pushed.

The list and the log walked, each entry placed, nothing judged; each
additional repository checked info only first, its one place; then what
is new committed, a library call, and pushed to origin's branch.

## The walk

The list and the log walked (`base-engineering-cpi`'s `lib/steps.js`,
`walkOver`), an entry out of order passed over; the commit's message
and its log entry the walk's (`engineering-cpi`'s
`docs/execution/steps.md`, "Commit points"):

- **A commit line next**: it closes each line back to the commit line
  above; its `done`, `step` `commit`, `by` `task-leader`, appended by a
  request to `cpi-task/log` (`exec.run`, never a function call), its
  `signedOff` the walk's (at least one line closed signing off, each
  that does ended on its `signed-off`), its note the one given, else
  the last closed line's ending entry's.
- **The position a commit line done, run again without a note** (a
  push refused, then fixed): nothing appended, its note the message.
- **Else** (another line next, a sign-off awaited, a failure or a halt
  the position's, the list's end; or a note given at a commit line
  done): nothing appended, the note given the message.

## Committed and pushed

- **Info only**: each additional repository against its base, its one
  place (`base-engineering-cpi`'s `lib/info.js`, `additionalCode`;
  CPI's and the own third-party repositories' code allowed).
- **The commit**: what is new, a library call (`lib/run.js`,
  `commitAll`), `Step <labels>: <note>`, the lines closed by commas,
  each once (none closed, the note alone).
- **The push**: to origin's branch (`pushTo`); a refused push stopped,
  nothing forced, nothing merged, run again the push alone.

## Signature

`commit(exec, { args })`: requested as `cpi-task/commit ["<note>"]`,
from the layer's root.

## Arguments

- `args`: the note, optional, one.

## Returns

`Committed: <message> (<commit>), its done logged, signedOff <true or
false>; pushed to origin's task/<label>.`, or `Nothing new to commit;
...`, logged at `info`; the request to `cpi-task/log` its entries under
this one's (`cpi-task.commit.cpi-task/log.<event>`). Attached: `commit`
(`commit`), `{ closes, signedOff, committed, head }`, `closes` the
labels closed (or `null`), `signedOff` the commit line's (or `null`),
`committed` whether a commit was made, `head` the layer's commit.

## Errors

- More than one argument, an empty note, a flag.
- Not a task layer's root (its branch `task/<label>`, its `steps.md`).
- No message: no commit line next and no note given, or a commit line
  next with nothing before it to close and no note given; nothing
  written.
- A note passed on to `cpi-task/log`, given or taken from the log,
  beginning with `--`: its request would read it as a flag; refused,
  said, nothing written (no `done`, no commit, no push).
- Code in an additional repository (info only), each named with its
  paths; a repository with no base: nothing written.
- The request to `cpi-task/log` refused (its entry not of the log's
  shape): nothing committed.
- The push refused: stopped, the commit kept, nothing forced, nothing
  merged; run again, the push alone.
