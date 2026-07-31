# Flora

Static HTML/CSS/JS site for a flower shop, with a small interactive layer:
dynamic product catalogue (search + Load More pagination), bestsellers and
testimonials loaded from an API, and an order modal with a custom checkbox.

## Running the API locally

The site expects a REST API at the base URL configured in
`js/apiClient.js` (`API_BASE_URL`). For local development, run the included
`db.json` through [json-server](https://github.com/typicode/json-server):

```bash
npx json-server db.json --port 3001
```

This serves:

- `GET /products` — bouquet catalogue (supports `_page`, `_limit`, and `q` search)
- `GET /feedbacks` — testimonials

With json-server running on port 3001, `js/apiClient.js` (which defaults to
`http://localhost:3001`) will pick it up automatically — just open
`index.html`.

## Deploying without a local server

For GitHub Pages (or any static host with no ability to run json-server),
point `API_BASE_URL` in `js/apiClient.js` at a hosted mock API instead (for
example a mockapi.io project seeded with the same `products` and `feedbacks`
collections from `db.json`). That's the only line that needs to change.
