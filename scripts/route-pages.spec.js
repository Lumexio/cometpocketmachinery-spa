import { describe, it, expect } from 'vitest'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ROUTES, writeRoutePages } from './route-pages.mjs'

describe('route pages', () => {
  it('writes a copy of the app page for each route, so GitHub Pages answers 200', () => {
    const dist = mkdtempSync(join(tmpdir(), 'route-pages-'))
    writeFileSync(join(dist, 'index.html'), '<div id="root"></div>')
    expect(writeRoutePages(dist)).toEqual(['privacy.html', 'terms.html'])
    expect(readFileSync(join(dist, 'terms.html'), 'utf8')).toBe('<div id="root"></div>')
  })

  it('covers every page the app routes to', () => {
    const app = readFileSync(join(process.cwd(), 'src/App.jsx'), 'utf8')
    const paths = [...app.matchAll(/<Route path="\/([^"*]+)"/g)].map((match) => match[1])
    expect([...paths].sort()).toEqual([...ROUTES].sort())
  })
})
