import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'

test('check Flutter startup and local imports', () => {
  const entry = 'lib/main.dart'
  const source = readFileSync(entry, 'utf8')
  assert.ok(source.trim(), entry + ' is empty')
  assert.match(source, /\bmain\s*\(/)
  assert.match(source, /\brunApp\s*\(/)
  for (const [, path] of source.matchAll(/^\s*import\s+['"]([^'":]+)['"]/gm)) {
    assert.ok(existsSync(join(dirname(entry), path)), 'Missing import ' + path)
  }
})
