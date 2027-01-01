// base-engineering-cpi-task: the handlers of the protocol cpi/task, a
// function each action of the package haiccing/base-engineering-cpi
// (README.md beside it; its handlers/mapping/mapping.json joins each
// action to its handler here); the shared code, the list, the log, the
// walk and the reads, base-engineering-cpi's, imported by its name. Every
// handler implements --dry-run (flags['dry-run']): everything but what
// writes or runs.
//   ENTRIES     the actions implemented here, the mapping's keys
//   external/   the handlers, fn(exec, form), each the action's name: next
//               (cpi/task/next), route (cpi/task/route), check
//               (cpi/task/check), measure (cpi/task/measure), log
//               (cpi/task/log)
export const ENTRIES = ['cpi/task/next', 'cpi/task/route', 'cpi/task/check', 'cpi/task/measure', 'cpi/task/log']
export { next } from './external/next/index.js'
export { route } from './external/route/index.js'
export { check } from './external/check/index.js'
export { measure } from './external/measure/index.js'
export { log } from './external/log/index.js'
