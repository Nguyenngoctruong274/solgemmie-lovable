# Solgemmie Jewelry

Local Vite React storefront recreated from the Lovable project source and completed with the Jade product album.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Run With Docker

```bash
docker compose up --build -d
```

Open:

```text
http://localhost:8088
```

Stop:

```bash
docker compose down
```

## Deploy From Git To A Docker Server

On a public VPS with Docker installed:

```bash
git clone <your-repo-url>
cd solgemmie-lovable-local
docker compose up --build -d
```

Then point your domain to the server IP, or open `http://<server-ip>:8088`.
