#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-$HOME/solgemmie-lovable}"
DOMAIN="${DOMAIN:-_}"
REPO_URL="${REPO_URL:-https://github.com/Nguyenngoctruong274/solgemmie-lovable.git}"

echo "==> Solgemmie deploy (Docker + host nginx on port 80)"

if ! command -v docker >/dev/null; then
  echo "Docker is required. Install Docker first."
  exit 1
fi

if ! command -v nginx >/dev/null; then
  echo "Installing nginx..."
  if command -v apt-get >/dev/null; then
    sudo apt-get update
    sudo apt-get install -y nginx
  elif command -v dnf >/dev/null; then
    sudo dnf install -y nginx
  else
    echo "Install nginx manually, then re-run this script."
    exit 1
  fi
fi

if [ ! -d "$APP_DIR/.git" ]; then
  git clone "$REPO_URL" "$APP_DIR"
fi

cd "$APP_DIR"
git pull

echo "==> Building and starting app (127.0.0.1:8088)"
docker compose -f docker-compose.yml -f docker-compose.host-nginx.yml down 2>/dev/null || true
docker compose -f docker-compose.yml -f docker-compose.host-nginx.yml up --build -d

NGINX_SITE="/etc/nginx/sites-available/solgemmie"
echo "==> Configuring host nginx (server_name: $DOMAIN)"
sudo cp deploy/nginx/host-reverse-proxy.conf "$NGINX_SITE"
sudo sed -i.bak "s/SERVER_NAME/$DOMAIN/" "$NGINX_SITE"
sudo rm -f "${NGINX_SITE}.bak"

if [ -d /etc/nginx/sites-enabled ]; then
  sudo ln -sf "$NGINX_SITE" /etc/nginx/sites-enabled/solgemmie
  sudo rm -f /etc/nginx/sites-enabled/default
fi

sudo nginx -t
sudo systemctl enable nginx
sudo systemctl reload nginx

echo ""
echo "Done. Open http://$(curl -s ifconfig.me 2>/dev/null || echo '<server-ip>')/"
echo "App health (local): curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8088/"
