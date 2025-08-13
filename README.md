# Next.js CNAME App

A dynamic Next.js application that renders different content based on the current hostname/subdomain.

The frontend gets the host from `window.location.hostname` and calls the `/api/client/<subdomain>` endpoint, data is already mocked for `status.localhost` and `snake.localhost`, returned data is used to render the page.

## Running

```bash
npm install
```

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000), [http://status.localhost:3000](http://status.localhost:3000) or [http://snake.localhost:3000](http://snake.localhost:3000) in your browser.