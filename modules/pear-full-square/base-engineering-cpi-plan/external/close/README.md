# close

A task closed in CPI's `wip/`, after the task: its block removed, its line and every line beneath it.

The lines it pulled in, when taken up or later, go with it. The pages
read through the one validator (`readPages`); `wip/` committed alone,
the message given, the task's summary, and pushed to origin's `main`.

## Signature

`close(exec, { args, flags })`: requested as `cpi-plan/close <label>
--message=<the task's summary> [--at=<CPI checkout>]`.

## Arguments

- `args`: the task's label.
- `flags`: `message`, the commit's, the task's summary, required; `at`,
  a folder in the CPI checkout or a layer's worktree, CPI found from it
  (`cpiOf`), the current folder by default.

## Returns

- `Closed: <label>'s block removed from wip/, with the <n> lines beneath
  it: <label>, ...; committed <hash>, pushed.` (or `no line beneath
  it`), logged at `info`.
- Again, the task not in `wip/`: `<label> not in wip/: nothing to
  close, nothing written; nothing to push.`, warned; a page of its own left
  uncommitted (a commit failed after it was written), committed with the
  message given, `the pages a failed commit left committed, <hash>;`;
  then, with commits not pushed (a push refused before), `<n> commits
  not pushed, pushed.`, the push alone.

## Errors

Each before anything is written but the last:

- No label, or not a label's form; no message, the task's summary.
- Not in a CPI checkout; its pages not valid (each problem said, by page
  and line).
- The label a line beneath a task, closed with that task.
- The push refused: stopped, the commit kept, nothing forced; run again,
  the push alone.
