// Single point of configuration for where API requests go.
//
// - Local development with json-server: leave this as the default below and
//   run `npx json-server db.json --port 3001` (see README).
// - Production (GitHub Pages): replace this string with your hosted mock API
//   base URL (e.g. a mockapi.io project URL) once it's created. Nothing else
//   in the codebase needs to change.
const API_BASE_URL = "http://localhost:3001";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});
