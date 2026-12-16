# test

A package of the task pre-released, its module copies equal first: baseline and package-test.

From the layer's root, a run each package of the task, in the plan's
order. The info check not here: `cpi-task/commit`'s, its one place.

## Copies equal

Each module the package carries that another of the task's packages
carries too, its copies equal (`base-engineering-cpi`'s
`lib/modules.js`, `same`), so the root's copy, the package's, is every
package's; a difference thrown, the modules named.

## Its pre-release

`base-engineering-cpi`'s `lib/prerelease.js`: `workspace/build/` seeded
from `sources/release/` with its list's packages; the workspace its root
(the task's module changes kept, the task's builder, the third-party
code planning's, the task's own copies laid over it);
`base-package-builder`'s `package-test.js` over it, its full set run
from the bundle; its totals from the report, `test-reports/full.json`.
What the builder writes into the package (its module copies,
`modules/README.md`, `third-party.json`, `test-reports/`) pushed with
it.

## Signature

`test(exec, { args })`: requested as `cpi-task/test <org>/<package>`,
from the layer's root.

## Arguments

- `args`: the package, a package of the task (`workspace/<org>/<package>`).

## Returns

`Tested: <org>/<package>, its pre-release passed, <n> units, tests
<passed>/<total>, asserts <passed>/<total>; content <hash>.`, logged at
`info`; the builder's output at `debug` (`prerelease.builder`).
Attached: `test` (`test`), `{ package, ok, content, units, tests,
asserts, failed }`.

## Errors

- No package, more than one; a flag.
- Not a task layer's root.
- Not a package of the task.
- A module's copies not equal across the task's packages, named.
- A package its list names not in `sources/release/`; the builder not
  in `sources/code/`.
- The pre-release failing: its units failing named, its totals said;
  the builder giving no line, its output said.
