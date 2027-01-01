# lib/

What the handlers share: the list and the log, the backlog and `wip/`, CPI and the scripts' library.

## Parts

- **steps.js**: reads a task's list and log, checks their format (`with` on any entry, no `signedOff` written, an old one read and ignored) and walks them, every entry placed but the researcher's run and a `note` before any step, down first, then the nearest above, a `note` with the step under way, a `waiting` and a `checkpoint` by label, no line changed by the three.
- **The report**: `steps.js` gives the cases it detects in the list and the log, the one function `cpi/task/check` and CPI's commit share.
- **Known issue**: the step logic of `steps.js` is documented in CPI's `docs/execution/`, a link upward.
- **list.js**: makes a route's lines for the task leader to add after the position.
- **layer.js**: reads a task's layer, and files at a revision such as a task's branch.
- **next.js**: says a task's next line, or the failure it stands at, and each task in progress with its next line.
- **measure.js**: measures a task's steps from its step log and its tool log, `headline.jsonl` and, for a run's ms, `detail.jsonl` by `guid`, a wait apart from the work.
- **backlog.js**: reads the backlog and `wip/` through one validator.
- **wip.js**: edits the backlog and `wip/`: a line added, a task taken, a line pulled in, a task closed.
- **orgs.js**: reads the organisations by role from CPI's `orgs.json`.
- **cpi.js**: finds CPI and its `sources/` from the working directory.
- **run.js**: runs commands, and commits and pushes what an action wrote.
- **info.js**: tells info from code in a file's change.
- **modules.js**: compares two folders as they are.
- **packages.js**: reads a root's packages from its folders.
- **third-party.js**: reads CPI's third-party list and installs the root's third-party code.
