# Test report: haiccing/base-engineering-cpi

The package passed its `full`: all 25 units, 1075 of 1075 tests and 4671 of 4671 asserts.

| | |
|---|---|
| Package | `haiccing/base-engineering-cpi` |
| Name | `full` |
| Result | passed |
| Units | 25 of 25 passed |
| Tests | 1075 of 1075 passed |
| Asserts | 4671 of 4671 passed |
| Run | 2027-01-01 21:34 UTC |
| Bare | v1.41.0 |
| Content | `5e954896ed369847703901539460fdb221abe0b80e4bfec99be31c12dc7e9cf3` |

## Units

| Unit | Result | Tests | Asserts |
|---|---|---|---|
| `engineering-cpi/atomic/principal-modules/principal` | passed | 4 of 4 | 77 of 77 |
| `package-builder/atomic/code-rules/rules` | passed | 1 of 1 | 2 of 2 |
| `package-builder/atomic/documentation-pages/pages` | passed | 268 of 268 | 268 of 268 |
| `package-builder/atomic/package-structure/ignored` | passed | 1 of 1 | 2 of 2 |
| `package-builder/atomic/package-structure/structure` | passed | 1 of 1 | 1 of 1 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-engineering-cpi` | passed | 66 of 66 | 678 of 678 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-engineering-cpi-plan` | passed | 42 of 42 | 248 of 248 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-engineering-cpi-task` | passed | 17 of 17 | 94 of 94 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-package-builder` | passed | 144 of 144 | 619 of 619 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-package-builder-logging` | passed | 13 of 13 | 33 of 33 |
| `package-builder/atomic/modules-units/units/pear-full-square/base-package-builder-test` | passed | 94 of 94 | 392 of 392 |
| `package-builder/atomic/modules-units/units/pear-full-square/mrepo-base-info` | passed | 12 of 12 | 81 of 81 |
| `package-builder/atomic/modules-units/units/pear-full-square/mrepo-base-request` | passed | 48 of 48 | 422 of 422 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-avro` | passed | 12 of 12 | 91 of 91 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-container-document` | passed | 1 of 1 | 8 of 8 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-git` | passed | 163 of 163 | 898 of 898 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-topic-folder` | passed | 10 of 10 | 54 of 54 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-uri` | passed | 22 of 22 | 215 of 215 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-value` | passed | 3 of 3 | 16 of 16 |
| `package-builder/atomic/modules-units/units/pear-full-square/mycelium-value-json` | passed | 1 of 1 | 3 of 3 |
| `package-builder/atomic/modules-units/units/pear-full-square/pkgm-base-check` | passed | 39 of 39 | 165 of 165 |
| `package-builder/atomic/dispatcher-units/dispatch` | passed | 21 of 21 | 178 of 178 |
| `package-builder/atomic/handlers-actions/actions` | passed | 5 of 5 | 18 of 18 |
| `package-builder/atomic/pre-release-program/program` | passed | 6 of 6 | 27 of 27 |
| `package-builder/atomic/documentation-rules/what-and-why` | passed | 81 of 81 | 81 of 81 |

## Known issues

| Page | Issue |
|---|---|
| `package.json` | Known issue: CPI's planning scripts and the handlers of cpi/plan carry the same functionality until CPI runs on the handlers alone: a fix made twice until then. |
| `README.md` | CPI's planning scripts and the handlers of `cpi/plan` carry the same functionality until CPI runs on the handlers alone. |
| `README.md` | the builder's specification folders, `example/`, `howto/`, `mrepo/` and `name/`, come in from its base by update and are not the package's own (`builder-layout`). |
| `howto/README.md` | dormant. |
| `mrepo/README.md` | dormant. |
| `protocols/cpi/task/log/README.md` | a step's pointer needs a how-to. |
| `protocols/cpi/task/route/README.md` | the `item` route needs a how-to. |
| `protocols/package/create-module/README.md` | `package/assemble` takes the modules from the root, so the new module is carried only where the root holds the package's copy. |
| `test/package-builder/README.md` | `pkgm-base-check`'s `README.md` and `validate/README.md` name the old URIs, and its `validate/package.test.js` expects the former layout, so it fails here and no bag runs it, the packages not yet brought to this layout still doing so; until its removal. |
| `test/package-builder/atomic/documentation-info/README.md` | dormant. |
| `test/package-builder/atomic/mrepo-folder/README.md` | dormant. |
| `test/package-builder/atomic/mrepo-instance/README.md` | dormant. |

Written by the package's pre-release from `full.json`, beside it. The content is the hash of the bundle that was tested, its test reports left out.
