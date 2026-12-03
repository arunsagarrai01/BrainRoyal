/**
 * Vite configuration for the React client.
 *
 * The API address is not hard-coded here: the browser reads it from
 * VITE_API_URL (see client/.env.example) through src/api.js.
 */
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
