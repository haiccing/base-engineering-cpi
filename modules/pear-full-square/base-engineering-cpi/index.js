// base-engineering-cpi: CPI's shared code, every function the protocol
// modules base-engineering-cpi-task (cpi/task) and base-engineering-cpi-plan
// (cpi/plan) share, imported by this module's name (README.md beside it;
// lib/README.md, a line a file).
//   lib/steps.js  a task's list and log, read and walked, every entry
//                 placed (cpi/task's reads not checking the shape again);
//                 the report, the cases detected in them
//   lib/list.js   the list's maintenance: a route's lines, by label
//   lib/layer.js  where the actions read: a layer, or from CPI's main its
//                 tasks' layers
//   lib/next.js   the next line, said
//   lib/measure.js  a task's steps measured: time, waits, tool runs,
//                 failures
//   lib/wip.js    wip/ and the backlog edited, for cpi/plan, on pages
//                 validated: a task and the lines it pulls in taken, a line
//                 pulled in, a line added; a task's block closed
//   lib/backlog.js  the backlog and wip/ read through one validator, for
//                 cpi/plan's handlers
//   lib/orgs.js   the organisations by role, from CPI's orgs.json
//   lib/cpi.js    CPI from the working directory: its checkout, sources/;
//                 the sources list's path
//   the scripts' library, CPI's scripts/lib/ as module code: lib/run.js
//                 (commands run; an action's own commit and push),
//                 lib/info.js (info told from code), lib/modules.js
//                 (folders compared), lib/packages.js (a root's packages),
//                 lib/third-party.js (the root's third-party code; its
//                 readList exported as readThirdPartyList)
export { EVENTS, ACTORS, OUTCOMES, CHECKPOINTS, isCommit, closedBy, closing, isEvaluation, evaluationLine, failedOf, named, signs, parseLine, listLines, parseList, readList, checkEvent, LABEL, STEP, parseLog, readLog, append, walk, parseEntries, CASES, report } from './lib/steps.js'
export { parseRoute, routeOf, routeLines, planItems, anchorOf } from './lib/list.js'
export { LIST, LOG, PLAN, TOOL_LOG, TOOL_DETAIL, readLayerOver } from './lib/layer.js'
export { nextIn, taskOver } from './lib/next.js'
export { checkHeadline, checkDetail, parseToolLog, parseDetail, runsOf, measureOf } from './lib/measure.js'
export { BACKLOG, WIP, itemsOf, pullsIn, closed, takenFrom, pulledFrom, added } from './lib/wip.js'
export { checkPages, readPages } from './lib/backlog.js'
export { ORGS, ROLES, readOrgs, orgsWith } from './lib/orgs.js'
export { cpiOf, sourcesOf, SOURCES_JSON, readJson } from './lib/cpi.js'
export { read, run, commitFiles, unpushed, pushTo, pushAgain, commitLeft } from './lib/run.js'
export { codeOf } from './lib/info.js'
export { differing } from './lib/modules.js'
export { listOf, listedPackages, isActive, platformsOf } from './lib/packages.js'
export { thirdPartyList, readList as readThirdPartyList, githubOf, thirdParty } from './lib/third-party.js'
