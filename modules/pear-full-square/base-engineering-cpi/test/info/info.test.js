// lib/info.js: a file's change told info or code, by its path, and
// package.json's by its keys.
import test from 'brittle'
import { codeOf } from '../../index.js'

test('codeOf: pages, a LICENSE and package.json\'s info keys info; the rest code', (t) => {
  t.alike([codeOf('a.md', '', ''), codeOf('x/LICENSE', '', ''), codeOf('modules/a.md', '', ''), codeOf('test-reports/r.md', '', ''), codeOf('a.js', '', '')], [false, false, true, true, true])
  t.is(codeOf('package.json', '{"a":1,"pending":[]}', '{"a":1,"pending":["x"]}'), false, 'its pending: info')
  t.is(codeOf('package.json', '{"a":1}', '{"a":2}'), true, 'another key: code')
  t.is(codeOf('package.json', 'not json', '{"a":1}'), true, 'not parsing: code')
  t.is(codeOf('package.json', null, '{"a":1}'), true, 'new: code')
})
