import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: './src/main.ts',
      name: 'FiveMClient',
      fileName: 'fivem-client',
      formats: ["es"],
    },
    // target: "es2017",
    minify: false,
    sourcemap: "inline",
  },
})
