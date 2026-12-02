#!/usr/bin/env bash
# Одноразовая настройка сервера AWS Lightsail под сайт Top Dog.
# Запуск в браузерном SSH Lightsail:  sudo bash lightsail-setup.sh
# Что делает: ставит nginx + rsync, создаёт папку сайта /var/www/top-dog,
# пользователя deploy и ключ для GitHub Actions. В конце печатает, что вписать в GitHub.
set -euo pipefail

WEB_ROOT=/var/www/top-dog
DEPLOY_USER=deploy
DOMAIN=top-dog.am

[ "$(id -u)" -eq 0 ] || { echo "Запустите через sudo"; exit 1; }
if [ -d /opt/bitnami ]; then
  echo "Это образ Bitnami — веб-сервер там свой. Остановлено, напишите Claude: BITNAMI"; exit 1
fi

. /etc/os-release
echo "== Система: $PRETTY_NAME"

if command -v apt-get >/dev/null; then
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -y -q
  apt-get install -y -q nginx rsync
  CONF=/etc/nginx/sites-available/top-dog
  LINK=/etc/nginx/sites-enabled/top-dog
  [ -e /etc/nginx/sites-enabled/default ] && mv /etc/nginx/sites-enabled/default /root/nginx-default-site.disabled
  LISTEN="listen 80 default_server; listen [::]:80 default_server;"
else
  dnf install -y -q nginx rsync || yum install -y -q nginx rsync
  CONF=/etc/nginx/conf.d/top-dog.conf
  LINK=""
  LISTEN="listen 80; listen [::]:80;"
fi

id "$DEPLOY_USER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$DEPLOY_USER"
mkdir -p "$WEB_ROOT"
chown -R "$DEPLOY_USER":"$DEPLOY_USER" "$WEB_ROOT"
[ -f "$WEB_ROOT/index.html" ] || echo '<!doctype html><title>Top Dog</title><p>Top Dog — скоро здесь будет сайт.</p>' > "$WEB_ROOT/index.html"

cat > "$CONF" <<NGINX
server {
    $LISTEN
    server_name $DOMAIN www.$DOMAIN _;
    root $WEB_ROOT;
    index index.html;

    location / {
        try_files \$uri \$uri/ \$uri.html =404;
    }
    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    location /assets/ {
        expires 30d;
        add_header Cache-Control "public";
    }
    error_page 404 /404.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json application/xml image/svg+xml;
    add_header X-Content-Type-Options nosniff;
    add_header Referrer-Policy strict-origin-when-cross-origin;
}
NGINX
[ -n "$LINK" ] && ln -sf "$CONF" "$LINK"

nginx -t
systemctl enable --now nginx
systemctl reload nginx

# Ключ для GitHub Actions
KEYDIR=/home/$DEPLOY_USER/.ssh
mkdir -p "$KEYDIR"
if [ ! -f "$KEYDIR/github_actions" ]; then
  ssh-keygen -t ed25519 -N "" -C "github-actions@top-dog-fe" -f "$KEYDIR/github_actions" -q
fi
grep -qxF "$(cat "$KEYDIR/github_actions.pub")" "$KEYDIR/authorized_keys" 2>/dev/null || cat "$KEYDIR/github_actions.pub" >> "$KEYDIR/authorized_keys"
chmod 700 "$KEYDIR"; chmod 600 "$KEYDIR/authorized_keys" "$KEYDIR/github_actions"
chown -R "$DEPLOY_USER":"$DEPLOY_USER" "$KEYDIR"

IP=$(curl -s --max-time 5 https://checkip.amazonaws.com || hostname -I | awk '{print $1}')
echo
echo "================ ГОТОВО ================"
echo "Публичный IP сервера: $IP"
echo "Проверка: http://$IP/ должна открыть заглушку Top Dog"
echo
echo "Секреты для GitHub (Settings → Secrets and variables → Actions → New repository secret):"
echo "  LIGHTSAIL_HOST     = $IP   (лучше статический IP Lightsail)"
echo "  LIGHTSAIL_SSH_KEY  = приватный ключ ниже, целиком, включая строки BEGIN/END"
echo
echo "Показать приватный ключ:  sudo cat $KEYDIR/github_actions"
echo "========================================"
