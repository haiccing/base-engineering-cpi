# take

A task taken up in CPI's `wip/` before the task: its backlog line and each line it pulls in moved from the backlog.

The task's line names what it pulls in in its closing clause,
``pulls in: `<label>`, `<label>`, ...``, each a backlog line's label; its line
put at the end of `wip/`'s list, the pulled-in beneath it, indented two
spaces, in the clause's order, each as it is; all of them out of the
backlog. The pages read through the one validator (`readPages`); the
two committed alone, the message given, and pushed to origin's `main`.

## Signature

`take(exec, { args, flags })`: requested as `cpi-plan/take <label>
--message=<text> [--at=<CPI checkout>]`.

## Arguments

- `args`: the task's label.
- `flags`: `message`, the commit's, required; `at`, a folder in the
  CPI checkout or a layer's worktree, CPI found from it (`cpiOf`), the
  current folder by default.

## Returns

- `Taken: <label> moved to wip/, <n> lines pulled in beneath it:
  <label>, ...; committed <hash>, pushed.` (or `no line pulled in`),
  logged at `info`.
- Again, the task in `wip/` already: `<label> in wip/ already: nothing
  written; nothing to push.`, warned; a page of its own left
  uncommitted (a commit failed after it was written), committed with the
  message given, `the pages a failed commit left committed, <hash>;`;
  then, with commits not pushed (a push refused before), `<n> commits
  not pushed, pushed.`, the push alone.

## Errors

Each before anything is written but the last:

- No label, or not a label's form; no message.
- Not in a CPI checkout; its pages not valid, each problem said, by page
  and line: a closing clause not of the form, a label twice across the
  two pages, a line pulling itself in, a label a backlog line pulls in
  not a backlog line (a pulled-in line's own clause not followed).
- The task not in the backlog (in `wip/` beneath another task, said).
- The task, or a line it pulls in, pulled in by another backlog line,
  each named: moved, it would leave the pages not valid.
- The push refused: stopped, the commit kept, nothing forced; run again,
  the push alone.
