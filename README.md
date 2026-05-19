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

## Push To GitHub

Repo: [Nguyenngoctruong274/solgemmie-lovable](https://github.com/Nguyenngoctruong274/solgemmie-lovable)

GitHub **does not accept account passwords** for `git push`. Use **SSH** (recommended) or a **Personal Access Token**.

### Option A — SSH (recommended)

1. Copy your public key: `cat ~/.ssh/id_ed25519.pub`
2. Add it: GitHub → **Settings** → **SSH and GPG keys** → **New SSH key**  
   https://github.com/settings/ssh/new
3. Push:

```bash
cd solgemmie-lovable-local
git remote set-url origin git@github.com:Nguyenngoctruong274/solgemmie-lovable.git
git push -u origin main
```

### Option B — HTTPS + token

1. Create a token: https://github.com/settings/tokens/new → **Generate new token (classic)** → enable **repo**
2. Clear old cached password (if push still fails):

```bash
printf 'host=github.com\nprotocol=https\n\n' | git credential-osxkeychain erase
```

3. Push; when prompted:
   - **Username**: `Nguyenngoctruong274`
   - **Password**: paste the token (not your GitHub login password)

```bash
git remote set-url origin https://github.com/Nguyenngoctruong274/solgemmie-lovable.git
git push -u origin main
```

## Deploy On VPS With Nginx (port 80)

Recommended: **host nginx** proxies to the Docker app on `127.0.0.1:8088`.

On Ubuntu VPS (as root or with sudo):

```bash
curl -fsSL https://raw.githubusercontent.com/Nguyenngoctruong274/solgemmie-lovable/main/deploy/deploy-vps-nginx.sh -o deploy-vps-nginx.sh
# or after git clone:
cd solgemmie-lovable
chmod +x deploy/deploy-vps-nginx.sh
DOMAIN=your-domain.com ./deploy/deploy-vps-nginx.sh
```

Use `DOMAIN=_` if you only have a server IP (no domain).

Manual steps:

```bash
git clone https://github.com/Nguyenngoctruong274/solgemmie-lovable.git
cd solgemmie-lovable
docker compose up --build -d
sudo cp deploy/nginx/host-reverse-proxy.conf /etc/nginx/sites-available/solgemmie
sudo sed -i 's/SERVER_NAME/your-domain.com/' /etc/nginx/sites-available/solgemmie
sudo ln -sf /etc/nginx/sites-available/solgemmie /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

Open `http://<server-ip>/` (port **80**). Open firewall ports **80** (and **443** if you add SSL later).

### Docker nginx on port 80 (no system nginx)

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d
```

Site on **http://localhost/** (port 80). App is internal-only (no public 8088).

### Legacy: port 8088 only

```bash
docker compose up --build -d
```

Open `http://<server-ip>:8088`.

Update after code changes:

```bash
cd solgemmie-lovable
git pull
docker compose down
docker compose up --build -d
sudo systemctl reload nginx
```

Stop:

```bash
docker compose down
```

### Port 8088 already in use

Another container is still bound to `8088` (often from an earlier `docker compose up`).

```bash
docker ps --format 'table {{.Names}}\t{{.Ports}}\t{{.Status}}' | grep 8088
cd ~/solgemmie-lovable
docker compose down
docker compose up --build -d
```

If the old project folder is unknown:

```bash
docker stop $(docker ps -q --filter publish=8088)
cd ~/solgemmie-lovable && docker compose up --build -d
```

If a container is already **Up** on 8088, the site may already work at `http://<server-ip>:8088` — open it before redeploying.
