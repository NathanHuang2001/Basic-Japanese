#!/bin/sh
# Gets the first HTTPS certificate for the site. Run it once on the server, from the project folder:
#   sh deploy/init-letsencrypt.sh                 (real certificate)
#   STAGING=1 sh deploy/init-letsencrypt.sh       (test certificate: not trusted by browsers, no rate limits)
# Optional: LETSENCRYPT_EMAIL=you@example.com for expiry notices.
#
# nginx cannot start without a certificate and Let's Encrypt cannot check the site without nginx, so this
# first puts a temporary self-signed certificate in place, starts nginx, then swaps in the real one.
# The certbot container then renews it automatically.
set -e
cd "$(dirname "$0")/.."

DOMAIN="${DOMAIN:-mojidojo.net}"
EXTRA_DOMAIN="${EXTRA_DOMAIN:-www.mojidojo.net}"
COMPOSE="docker compose -f docker-compose.prod.yml"
LIVE="/etc/letsencrypt/live/$DOMAIN"

# An existing real certificate is kept, so running this twice cannot use up Let's Encrypt's limits
if $COMPOSE run --rm --no-deps --entrypoint sh certbot -c "[ -f $LIVE/fullchain.pem ] && ! openssl x509 -in $LIVE/fullchain.pem -noout -subject | grep -q 'CN *= *localhost'"; then
  if [ "${FORCE:-0}" != "1" ]; then
    echo "A certificate for $DOMAIN already exists. Run with FORCE=1 to replace it."
    exit 0
  fi
fi

EMAIL_ARG="--register-unsafely-without-email"
[ -n "$LETSENCRYPT_EMAIL" ] && EMAIL_ARG="--email $LETSENCRYPT_EMAIL"
STAGING_ARG=""
[ "${STAGING:-0}" = "1" ] && STAGING_ARG="--staging"

echo "1/4 Temporary certificate so nginx can start"
$COMPOSE run --rm --no-deps --entrypoint sh certbot -c "
  rm -rf $LIVE /etc/letsencrypt/archive/$DOMAIN /etc/letsencrypt/renewal/$DOMAIN.conf &&
  mkdir -p $LIVE &&
  openssl req -x509 -nodes -newkey rsa:2048 -days 1 -keyout $LIVE/privkey.pem -out $LIVE/fullchain.pem -subj '/CN=localhost'"

echo "2/4 Starting the site"
$COMPOSE up -d nginx

echo "3/4 Asking Let's Encrypt for the real certificate"
$COMPOSE run --rm --no-deps --entrypoint sh certbot -c "rm -rf $LIVE /etc/letsencrypt/archive/$DOMAIN /etc/letsencrypt/renewal/$DOMAIN.conf"
$COMPOSE run --rm --no-deps --entrypoint certbot certbot certonly --webroot -w /var/www/certbot \
  $STAGING_ARG $EMAIL_ARG -d "$DOMAIN" -d "$EXTRA_DOMAIN" --rsa-key-size 4096 --agree-tos --non-interactive

echo "4/4 Loading the certificate and starting the renewal service"
$COMPOSE exec nginx nginx -s reload
$COMPOSE up -d
echo "Done: https://$DOMAIN"
