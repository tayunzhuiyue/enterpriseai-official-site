import { readFile, writeFile } from 'node:fs/promises'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
})

try {
  const { default: App } = await server.ssrLoadModule('/src/main.jsx')
  const page = new URL('../dist/index.html', import.meta.url)
  let html = await readFile(page, 'utf8')
  for (const stylesheet of html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)) {
    const filename = stylesheet[1].split('/').pop()
    const css = await readFile(new URL(`../dist/assets/${filename}`, import.meta.url), 'utf8')
    html = html.replace(stylesheet[0], () => `<style>${css}</style>`)
  }
  const root = '<div id="root"></div>'
  if (!html.includes(root))
    throw new Error('Missing root element in the built homepage.')
  await writeFile(
    page,
    html.replace(
      root,
      () => `<div id="root">${renderToString(React.createElement(App))}</div>`,
    ).replaceAll('https://www.enterpriseai.com.cn/', process.env.SITE_URL || 'https://www.enterpriseai.com.cn/'),
  )

  if (process.env.SITE_URL) {
    for (const filename of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
      const file = new URL(`../dist/${filename}`, import.meta.url)
      const content = await readFile(file, 'utf8')
      await writeFile(file, content.replaceAll('https://www.enterpriseai.com.cn/', process.env.SITE_URL))
    }
  }
} finally {
  await server.close()
}
