# open

A task's layer opened: the branch `task/<label>` made from `main`'s `model-task/`, its step log empty, and pushed.

Origin's `main` fetched; its `model-task/`'s tree, an empty
`steps.jsonl` added beside it, the branch's first commit, `task/<label>:
opened from main's model-task`, written through an index of its own (CPI's
checkout and its index left as they are) and pushed to origin as
`task/<label>`. CPI's checkout found from the folder given
(`base-engineering-cpi`'s `lib/cpi.js`, `cpiOf`); the label's form
`base-engineering-cpi`'s `LABEL`.

## Signature

`open(exec, { args, flags })`: requested as `cpi-task/open <label>
[--at=<CPI checkout>]`.

## Arguments

- `args`: the task's label, `[a-z0-9][a-z0-9-]*`.
- `flags`: `at`, a folder in CPI's checkout, CPI found from it, the
  current folder by default.

## Returns

`Opened: task/<label>, <commit>, from main's model-task/, its step log
empty; pushed.`, logged at `info`. Attached: `layer` (`layer`), `{
branch, commit }`.

## Errors

- No label, or not of its form.
- Not in a CPI checkout; origin's `main` without `model-task/`.
- `task/<label>` on origin already: `task/<label>: exists`, nothing
  pushed.
- A git command failing, its stderr said.
