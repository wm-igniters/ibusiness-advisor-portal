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
  const port = Number(loadEnv(mode, root, 'APP_').APP_PORT)
  if (!port) throw new Error(`APP_PORT is missing or invalid in .env.${mode}`)

  return {
    // Without the ignore, building stage or prod reloads the open dev page.
    server: { port, strictPort: true, watch: { ignored: ['**/dist/**'] } },
    preview: { port, strictPort: true },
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
  test: { environment: 'node', include: ['src/**/*.test.js'] },
  ...(mode === 'test' ? {} : environmentConfig(mode)),
}))
