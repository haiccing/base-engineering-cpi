# cpi-task/

The protocol cpi-task's records: a task's actions, on its layer.

Each run standalone, `build` true, and not the platform's, `runtime`
false: `bare <bundle> cpi-task/<action> [args...]`, two levels. Each
handler is the module `base-engineering-cpi-task`'s function of the
action's name (its camelCase where hyphenated). `commit` commits and
pushes the layer, its done a request to `log`; `close` local's (its
deletion); `setup`, `update`, `update-base` and `test` the workspace's,
from the layer's root; `push`, `integrate` and `publish` the release's,
local's, each declaring `dryRun`, its dry run its handler's.

## Records

| record | handler | input | output |
|---|---|---|---|
| `check.json` | `pear-full-square/base-engineering-cpi-task/check` | `folder` | `message` |
| `close.json` | `pear-full-square/base-engineering-cpi-task/close` | `label` | `message` |
| `commit.json` | `pear-full-square/base-engineering-cpi-task/commit` | `note` | `message` |
| `integrate.json` | `pear-full-square/base-engineering-cpi-task/integrate` | `package` | `message` |
| `log.json` | `pear-full-square/base-engineering-cpi-task/log` | `entry` | `message` |
| `measure.json` | `pear-full-square/base-engineering-cpi-task/measure` | `folder` | `message` |
| `next.json` | `pear-full-square/base-engineering-cpi-task/next` | `folder` | `message` |
| `open.json` | `pear-full-square/base-engineering-cpi-task/open` | `label` | `message` |
| `publish.json` | `pear-full-square/base-engineering-cpi-task/publish` | `package` | `message` |
| `push.json` | `pear-full-square/base-engineering-cpi-task/push` | `signed-off` | `message` |
| `route.json` | `pear-full-square/base-engineering-cpi-task/route` | `route` | `message` |
| `setup.json` | `pear-full-square/base-engineering-cpi-task/setup` | `repository` | `message` |
| `test.json` | `pear-full-square/base-engineering-cpi-task/test` | `package` | `message` |
| `update-base.json` | `pear-full-square/base-engineering-cpi-task/updateBase` | `repository` | `message` |
| `update.json` | `pear-full-square/base-engineering-cpi-task/update` | `package` | `message` |
