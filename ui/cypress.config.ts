import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', // URL base para Vite (ajustado al puerto forzado)
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
