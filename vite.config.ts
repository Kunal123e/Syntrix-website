import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function resolveShowSynx(): boolean {
  if (process.env.SHOW_SYNX === 'false') return false
  if (process.env.SHOW_SYNX === 'true') return true
  const cfg = fs.readFileSync(path.resolve('src/siteConfig.ts'), 'utf8')
  // Match literal flag declaration default in siteConfig.ts if present
  const m = cfg.match(/SHOW_SYNX:\s*(true|false)/)
  return m ? m[1] === 'true' : true
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __SHOW_SYNX__: JSON.stringify(resolveShowSynx()),
  },
  build: {
    target: 'es2020',
  },
})
