// base-engineering-cpi-task: the handlers of the protocol cpi/task, a
// function each action of the package haiccing/base-engineering-cpi
// (README.md beside it; its handlers/mapping/mapping.json joins each
// action to its handler here); the shared code, the list, the log, the
// walk and the reads, CPI found, the scripts' library (the info check, the
// layer's commit and push, the workspace and its bases, the module copies
// compared, the pre-release), base-engineering-cpi's, imported by its
// name; the builder's actions, base-package-builder's, imported by its
// name. Every handler implements --dry-run (flags['dry-run']): everything
// but what writes or runs.
//   ENTRIES     the actions implemented here, the mapping's keys
//   external/   the handlers, fn(exec, form), each the action's name: next
//               (cpi/task/next), route (cpi/task/route), check
//               (cpi/task/check), measure (cpi/task/measure), log
//               (cpi/task/log); open (cpi/task/open, a layer opened),
//               commit (cpi/task/commit, a commit line: its own done
//               appended, the layer committed and pushed, the report
//               printed, nothing refused), close (cpi/task/close, a layer deleted); setup
//               (cpi/task/setup, a repository into the workspace), update
//               (cpi/task/update, a package brought up from sources, its
//               modules and its base folders, the builder's), rebase
//               (cpi/task/rebase, a copy brought up to its main), test
//               (cpi/task/test, a package pre-released, its module copies
//               equal); local's: push (cpi/task/push, the info-only check,
//               then the signed-off change into the package's and the
//               additional repositories, signoff.package), integrate (cpi/task/integrate, the
//               packages including it deployed and tested,
//               signoff.integration), publish (cpi/task/publish, a
//               package's own release), pushRequest (cpi/task/push-request,
//               its changed modules and base folders from its release, the
//               builder's, each copy committed and pushed)
export const ENTRIES = ['cpi/task/next', 'cpi/task/route', 'cpi/task/check', 'cpi/task/measure', 'cpi/task/log', 'cpi/task/open', 'cpi/task/commit', 'cpi/task/close', 'cpi/task/setup', 'cpi/task/update', 'cpi/task/rebase', 'cpi/task/test', 'cpi/task/push', 'cpi/task/integrate', 'cpi/task/publish', 'cpi/task/push-request']
export { next } from './external/next/index.js'
export { route } from './external/route/index.js'
export { check } from './external/check/index.js'
export { measure } from './external/measure/index.js'
export { log } from './external/log/index.js'
export { open } from './external/open/index.js'
export { commit } from './external/commit/index.js'
export { close } from './external/close/index.js'
export { setup } from './external/setup/index.js'
export { update } from './external/update/index.js'
export { rebase } from './external/rebase/index.js'
export { test } from './external/test/index.js'
export { push } from './external/push/index.js'
export { integrate } from './external/integrate/index.js'
export { publish } from './external/publish/index.js'
export { pushRequest } from './external/push-request/index.js'
