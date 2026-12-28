// Customization for how developement server runs, how application is built, how modules are resolved and how external api are accessed.
import { fileURLToPath, URL } from 'node:url'
import react, {reactCompilerPreset} from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import babel from '@rolldown/plugin-babel'


const root = fileURLToPath(new URL('.', import.meta.url))
const environments = ['dev', 'stage', 'prod']

// strictPort: fail when the port is taken instead of moving to another
// environment's port.
function environmentConfig(mode) {
  if (!environments.includes(mode)) {
    throw new Error(`Unknown environment "${mode}". Use --mode ${environments.join(', ')}, or the npm scripts.`)
  }
  const { APP_PORT, APP_BFF_TARGET } = loadEnv(mode, root, 'APP_')
  const port = Number(APP_PORT)
  if (!port) throw new Error(`APP_PORT is missing or invalid in .env.${mode}`)

  // Forwards /bff so that the browser sees one origin, as it will once deployed.
  const proxy = APP_BFF_TARGET ? { '/bff': { target: APP_BFF_TARGET, changeOrigin: true } } : undefined

  return {
    // Without the ignore, building stage or prod reloads the open dev page.
    server: { port, strictPort: true, proxy, watch: { ignored: ['**/dist/**'] } },
    preview: { port, strictPort: true, proxy },
    build: { outDir: `dist/${mode}` },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    })
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: { environment: 'node', include: ['tests/**/*.test.{js,jsx}'] },
  ...(mode === 'test' ? {} : environmentConfig(mode)),
}))
