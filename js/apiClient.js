// Single point of configuration for where API requests go.
//
// Primary target: a hosted mockapi.io project (works from GitHub Pages with
// no local server). Once you create your project, paste its base URL below
// — it looks like "https://XXXXXXXXXXXXXXXX.mockapi.io/api/v1" (mockapi may
// or may not include the "/api/v1" part depending on how the project was
// set up; use exactly what mockapi.io shows you).
//
// The rest of the app (catalogue.js, bestsellers.js) already sends params
// in mockapi's format: `page`/`limit` for pagination, plain `field=value`
// for filtering. If you ever switch to a local json-server instead, those
// two files need `page`->`_page`, `limit`->`_limit`, and `title`->`q`.
const API_BASE_URL = "https://REPLACE-WITH-YOUR-MOCKAPI-PROJECT-URL";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

