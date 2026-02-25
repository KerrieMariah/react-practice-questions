import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, readdirSync, existsSync } from 'fs'
import { join, resolve } from 'path'

const QUESTIONS_DIR = resolve(__dirname, '../questions')

function questionsContentPlugin() {
  const virtualModuleId = 'virtual:questions-content'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  return {
    name: 'questions-content',
    resolveId(id: string) {
      if (id === virtualModuleId) return resolvedVirtualModuleId
    },
    load(id: string) {
      if (id === resolvedVirtualModuleId) {
        const content: Record<string, string> = {}
        if (existsSync(QUESTIONS_DIR)) {
          for (const slug of readdirSync(QUESTIONS_DIR)) {
            const mdxPath = join(QUESTIONS_DIR, slug, 'en-US.mdx')
            if (existsSync(mdxPath)) {
              content[slug] = readFileSync(mdxPath, 'utf-8')
            }
          }
        }
        return `export default ${JSON.stringify(content)}`
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), questionsContentPlugin()],
})
