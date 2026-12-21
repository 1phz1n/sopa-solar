import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/** O Netlify responde endereços que não existem com o 404.html (e o status 404). É a mesma página do site. */
function pagina404(): Plugin {
  return {
    name: 'pagina-404',
    apply: 'build',
    writeBundle: ({ dir }) => copyFileSync(join(dir!, 'index.html'), join(dir!, '404.html')),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pagina404()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'scroll'
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
