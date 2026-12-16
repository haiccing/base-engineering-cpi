# close

A task's layer deleted: the branch `task/<label>` deleted on origin.

Local's (a cloud session's git proxy refuses the deletion). Nothing of
the sequence checked, nor what the branch carries: the task leader's
(the task's last line, close, after digest's commit line;
`cpi-plan/close` on `main` after it). Not there, nothing done, said.
CPI's checkout found from the folder given (`base-engineering-cpi`'s
`lib/cpi.js`, `cpiOf`); the label's form `base-engineering-cpi`'s
`LABEL`.

## Signature

`close(exec, { args, flags })`: requested as `cpi-task/close <label>
[--at=<CPI checkout>]`.

## Arguments

- `args`: the task's label, `[a-z0-9][a-z0-9-]*`.
- `flags`: `at`, a folder in CPI's checkout, CPI found from it, the
  current folder by default.

## Returns

- `Closed: task/<label> deleted, its head <commit>.`, logged at `info`.
- Not there: `task/<label> not there: nothing deleted.`, warned.

Attached: `layer` (`layer`), `{ branch, deleted, head }`, or `{ branch,
deleted, why }`, `deleted` false, `why` `not there`.

## Errors

- No label, or not of its form.
- Not in a CPI checkout.
- A git command failing (the deletion refused), its stderr said.
