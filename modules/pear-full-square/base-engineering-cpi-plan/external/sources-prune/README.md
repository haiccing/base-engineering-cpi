# sources-prune

CPI's `sources/` after a task: haicc's list of source folders kept to the folders that are there.

Each `folder:` entry of `sources/haicc/sources.list` whose folder is
gone taken off (`haicc sources unlink`, the entry as listed), each
said; the folders there and the other sources (`github:<org>`) kept.
`sources/` the link resolved, as haicc registered it; the list read
whole first, each unlink writing it again.

## Signature

`sourcesPrune(exec, { args, flags })`: requested as
`cpi-plan/sources-prune [--at=<CPI checkout>]`.

## Arguments

- `args`: none.
- `flags`: `at`, a folder in the CPI checkout, CPI found from it
  (`cpiOf`), the current folder by default.

## Returns

- `Pruned: <n> folders gone, taken off <list>: <folder>, ...; <k>
  kept.`, or `Nothing pruned: every folder of <list> there, <k>
  kept.`, logged at `info`; each folder taken off logged at `info`.

Attached: `pruned` (`pruned`), `{ list, gone, kept }`.

## Errors

- An argument.
- Not in a CPI checkout; its `sources/` not there, or no
  `haicc/sources.list`: nothing pruned.
- haicc's unlink failing.
