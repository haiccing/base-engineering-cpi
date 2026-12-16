# cpi-plan/

The protocol cpi-plan's records: the planning list's actions, on CPI's main.

Each run standalone, `build` true, and not the platform's, `runtime`
false: `bare <bundle> cpi-plan/<action> [args...]`, two levels. Each
handler is the module `base-engineering-cpi-plan`'s function of the
action's name (its camelCase where hyphenated). `add`, `take`, `pull`,
`close` and `sources-list` each commit the pages they wrote, the
message given, and push them to `main`; `sources-list` local's (its
`gh`), its dry run declared, `dryRun` true.

## Records

| record | handler | input | output |
|---|---|---|---|
| `add.json` | `pear-full-square/base-engineering-cpi-plan/add` | `line` | `message` |
| `close.json` | `pear-full-square/base-engineering-cpi-plan/close` | `label` | `message` |
| `next.json` | `pear-full-square/base-engineering-cpi-plan/next` | `folder` | `message` |
| `platform-state.json` | `pear-full-square/base-engineering-cpi-plan/platformState` | `folder` | `message` |
| `pull.json` | `pear-full-square/base-engineering-cpi-plan/pull` | `pull` | `message` |
| `sources.json` | `pear-full-square/base-engineering-cpi-plan/sources` | `refresh` | `message` |
| `sources-list.json` | `pear-full-square/base-engineering-cpi-plan/sourcesList` | `commit` | `message` |
| `sources-prune.json` | `pear-full-square/base-engineering-cpi-plan/sourcesPrune` | `folder` | `message` |
| `take.json` | `pear-full-square/base-engineering-cpi-plan/take` | `label` | `message` |
