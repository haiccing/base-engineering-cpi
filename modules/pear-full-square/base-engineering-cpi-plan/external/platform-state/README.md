# platform-state

The Platform State Report, CPI's: the platform's state from CPI's `sources/`, written into `sources/platform-state/`.

Read from `orgs.json`, the organisations (the packages organisations,
`orgsWith`), and from `sources/`: every package in their folders of
`code/` whatever its status, the modules (the root's `workspaces`,
written by `cpi-plan/sources`), the platforms (haicc's pins). A working
folder, no state, written anew each run; each by name, sorted.

## Records

- **`state.json`**, plain JSON: `{ made, organisations, platforms,
  statuses, packages, modules, problems }`; a package its `name`,
  `status`, `pending`, `signoff`, `modules`, `install` (its list but
  itself), `dependents`, `principalOf`, `nextBuild` and `nextInfo` (its
  carried copies, `modules/<org>/<module>/`, differing from the module
  in code, in info: `differing`, `codeOf`); a module its `name`,
  `status`, `pending`, `imports` (by a bare name, its own code, its
  tests aside), `principal`, `carriers`; the problems: a module with no
  principal or more than one, a list naming a package not here, a copy
  of a module not here.
- **`report.md`**: the same to read, a table of packages, a table of
  modules, then the problems.

## Signature

`platformState(exec, { args, flags })`: requested as
`cpi-plan/platform-state [--at=<CPI checkout>]`.

## Arguments

- `args`: none.
- `flags`: `at`, a folder in the CPI checkout, CPI found from it
  (`cpiOf`), the current folder by default.

## Returns

- `The Platform State Report written: <folder>, <n> packages, <m>
  modules, <p> problems.`, logged at `info`; the problems, when there
  are, warned: said, not failed.

Attached: `platform-state` (`platform-state`), `{ written, packages,
modules, problems }`, counts.

## Errors

- An argument.
- Not in a CPI checkout; no `orgs.json`, or not of its form; no root
  (`code/package.json`), or a module it names not there; no haicc pins.
