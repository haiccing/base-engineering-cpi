# add

A line written into CPI's backlog, at its top or before a backlog line; committed and pushed.

The line, ``- `<label>`: <text>``, put before the backlog's first line,
or before the line `--before` names; its closing clause, ``pulls in:
`<label>`, ...``, each label a backlog line. The pages read through the
one validator (`readPages`); the backlog committed alone, the message
given, and pushed to origin's `main`.

## Signature

`add(exec, { args, flags })`: requested as `cpi-plan/add <label> <text>
--message=<text> [--before=<label>] [--at=<CPI checkout>]`.

## Arguments

- `args`: the line's label, then its text, one line.
- `flags`: `message`, the commit's, required; `before`, a backlog line's
  label, the new line put before it (the backlog's top by default);
  `at`, a folder in the CPI checkout or a layer's worktree, CPI found
  from it (`cpiOf`), the current folder by default.

## Returns

- `Added: <label> into the backlog, at its top; committed <hash>,
  pushed.` (or `before <label>`), logged at `info`.
- Again, the label in the backlog or `wip/` already: `<label> in the
  backlog or wip/ already: nothing written; nothing to push.`, warned;
  a page of its own left
  uncommitted (a commit failed after it was written), committed with the
  message given, `the pages a failed commit left committed, <hash>;`;
  then, with commits not pushed (a push refused before), `<n> commits
  not pushed, pushed.`, the push alone.

## Errors

Each before anything is written but the last:

- Not two arguments; no message; `--before` without a label.
- Not in a CPI checkout; its pages not valid (each problem said, by page
  and line).
- The label, or `--before`'s, not a label's form; the text empty or more
  than a line.
- Its closing clause not of the form, pulling the line itself in, or
  naming a label not a backlog line (in `wip/`, where).
- `--before` not a backlog line.
- The push refused: stopped, the commit kept, nothing forced; run again,
  the push alone.
