# Flora

Static HTML/CSS/JS site for a flower shop, with a small interactive layer:
dynamic product catalogue (search + Load More pagination), bestsellers and
testimonials loaded from an API, and an order modal with a custom checkbox.

## API setup (mockapi.io — primary)

The site is wired to a hosted [mockapi.io](https://mockapi.io) project by
default (see `js/apiClient.js`, `API_BASE_URL`). Steps to set one up:

1. Create a free mockapi.io project.
2. Add a `products` resource with fields: `title` (String), `price` (Number),
   `image` (String), `description` (String), `featured` (Boolean).
3. Add a `feedbacks` resource with fields: `text` (String), `author` (String).
4. Seed both from `db.json` (see the project chat/README notes for a quick
   console script that POSTs everything in one go).
5. Copy the project's base URL into `API_BASE_URL` in `js/apiClient.js`.

`catalogue.js` and `bestsellers.js` already send params in mockapi's format:
`page` / `limit` for pagination, and plain `field=value` for filtering
(e.g. `?title=rose`, `?featured=true`).

## Running against json-server instead (local dev fallback)

```bash
npx json-server db.json --port 3001
```

This serves the same two collections, but with **different param names**
(`_page`/`_limit` and a `q` full-text search instead of `title`). If you
switch `API_BASE_URL` to `http://localhost:3001`, update the params in
`catalogue.js` accordingly.

