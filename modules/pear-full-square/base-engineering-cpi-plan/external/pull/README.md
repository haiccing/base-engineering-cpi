# pull

A backlog line pulled into a task in progress: moved from CPI's backlog to beneath the task in `wip/`.

Put after the lines beneath the task already, indented two spaces, as
it is; the task's own line unchanged. The pages read through the one
validator (`readPages`); the two committed alone, the message given,
and pushed to origin's `main`.

## Signature

`pull(exec, { args, flags })`: requested as `cpi-plan/pull <label>
<item> --message=<text> [--at=<CPI checkout>]`.

## Arguments

- `args`: the task's label, then the backlog line's.
- `flags`: `message`, the commit's, required; `at`, a folder in the
  CPI checkout or a layer's worktree, CPI found from it (`cpiOf`), the
  current folder by default.

## Returns

- `Pulled: <item> moved beneath <label> in wip/; committed <hash>,
  pushed.`, logged at `info`.
- Again, beneath the task already: `<item> beneath <label> in wip/
  already: nothing written; nothing to push.`, warned; a page of its own left
  uncommitted (a commit failed after it was written), committed with the
  message given, `the pages a failed commit left committed, <hash>;`;
  then, with commits not pushed (a push refused before), `<n> commits
  not pushed, pushed.`, the push alone.

## Errors

Each before anything is written but the last:

- Either label missing, or not a label's form; the item the task
  itself; no message.
- Not in a CPI checkout; its pages not valid (each problem said, by page
  and line).
- The task not a task in `wip/` (a line beneath another, said).
- The item not in the backlog (in `wip/`, where), or pulled in by
  another backlog line, named: moved, it would leave the pages not valid.
- The push refused: stopped, the commit kept, nothing forced; run again,
  the push alone.
