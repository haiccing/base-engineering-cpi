// The package's own test of its principal modules, base-engineering-cpi,
// base-engineering-cpi-task and base-engineering-cpi-plan: each index.js
// loading from the package's modules/, each entry it names a record of the
// package's dispatcher, its handler exported, a record declaring dryRun its
// dry run reaching its handler (README.md beside it); imported
// inside the test's body by a literal path, so a module that does not load
// fails the test, said.
import test from '../../../modules/node_modules/brittle/index.js'
import { readFileSync } from '../../../modules/node_modules/bare-fs/index.js'

// The records declaring dryRun, their handlers' dry runs; a record read.
const DRY_RUN = ['cpi-task/push', 'cpi-task/integrate', 'cpi-task/publish', 'cpi-plan/sources-list']
const recordOf = target => JSON.parse(readFileSync(new URL(`../../../handlers/${target}.json`, import.meta.url), 'utf8'))

const load = () => Promise.all([
  import('../../../modules/pear-full-square/base-engineering-cpi/index.js'),
  import('../../../modules/pear-full-square/base-engineering-cpi-task/index.js'),
  import('../../../modules/pear-full-square/base-engineering-cpi-plan/index.js')
])

test('its principal modules load: each index.js, its entries a list', async (t) => {
  for (const m of await load()) t.ok(Array.isArray(m.ENTRIES), 'its entries, ENTRIES, a list')
})

test('its entries: each a record of the dispatcher, its handler exported by its module', async (t) => {
  const [cpi, task, plan] = await load()
  const { run } = await import('../../../main.js')
  t.alike(cpi.ENTRIES, ['cpi/next', 'cpi/list/route', 'cpi/list/check', 'cpi/measure', 'cpi/wip/take', 'cpi/wip/pull', 'cpi/wip/close'])
  t.alike(task.ENTRIES, ['cpi-task/next', 'cpi-task/route', 'cpi-task/check', 'cpi-task/measure', 'cpi-task/log', 'cpi-task/open', 'cpi-task/commit', 'cpi-task/close', 'cpi-task/setup', 'cpi-task/update', 'cpi-task/update-base', 'cpi-task/test', 'cpi-task/push', 'cpi-task/integrate', 'cpi-task/publish'])
  t.alike(plan.ENTRIES, ['cpi-plan/next', 'cpi-plan/add', 'cpi-plan/take', 'cpi-plan/pull', 'cpi-plan/close', 'cpi-plan/sources', 'cpi-plan/sources-list', 'cpi-plan/sources-prune', 'cpi-plan/platform-state'])
  for (const [m, name] of [[cpi, 'base-engineering-cpi'], [task, 'base-engineering-cpi-task'], [plan, 'base-engineering-cpi-plan']]) {
    for (const target of m.ENTRIES) {
      const a = await run(target, { dryRun: true })
      // a record declaring dryRun: its dry run its handler's, refused here by
      // its own usage (no argument, or no message), nothing run; its record
      // read beside it
      const declared = DRY_RUN.includes(target)
      if (declared) t.ok(!a.ok && a.message.startsWith(`${target} `) && recordOf(target).dryRun === true, `${target}: dryRun declared, its dry run reaching its handler, refused by its own usage`)
      const r = declared ? recordOf(target) : a.attachments[0]?.value?.[0]
      t.ok((declared || a.ok) && r?.build === true && r?.runtime === false, `${target}: a record, build true, runtime false`)
      t.is(r?.handler?.split('/').slice(0, 2).join('/'), `pear-full-square/${name}`, `${target}: its handler in ${name}`)
      t.is(typeof m[r?.handler?.split('/').pop()], 'function', `${target}: its handler, ${r?.handler}, exported`)
    }
  }
})
