// The package's own test of its principal module, base-engineering-cpi:
// its index.js loading from the package's modules/, each entry it names a
// record of the package's dispatcher, its handler exported (README.md
// beside it); imported inside the test's body by a literal path, so a
// module that does not load fails the test, said.
import test from '../../../modules/node_modules/brittle/index.js'

test('its principal module loads: its index.js, its entries a list', async (t) => {
  const cpi = await import('../../../modules/pear-full-square/base-engineering-cpi/index.js')
  t.ok(Array.isArray(cpi.ENTRIES), 'its entries, ENTRIES, a list')
})

test('its entries: each a record of the dispatcher, its handler exported by the module', async (t) => {
  const cpi = await import('../../../modules/pear-full-square/base-engineering-cpi/index.js')
  const { run } = await import('../../../main.js')
  t.alike(cpi.ENTRIES, ['cpi/next', 'cpi/list/commits', 'cpi/list/route', 'cpi/list/check', 'cpi/measure', 'cpi/wip/take', 'cpi/wip/pull', 'cpi/wip/close'])
  for (const target of cpi.ENTRIES) {
    const a = await run(target, { dryRun: true })
    const r = a.attachments[0]?.value?.[0]
    t.ok(a.ok && r?.build === true && r?.runtime === false, `${target}: a record, build true, runtime false`)
    t.is(typeof cpi[r?.handler?.split('/').pop()], 'function', `${target}: its handler, ${r?.handler}, exported`)
  }
})
