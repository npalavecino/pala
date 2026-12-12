#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# nmpalavecino-update — deploy por "pull": el VPS descarga la imagen nueva solo.
#
# Lo ejecuta cada minuto el timer de systemd nmpalavecino-update.timer, como el
# usuario `deploy` (sin SSH, sin sudo). GitHub nunca se conecta al servidor.
#
#   1. `docker compose pull`: trae la imagen publicada (tag IMAGE_TAG, default latest).
#   2. Si cambió, recrea el contenedor y espera a que el healthcheck dé "healthy".
#   3. Si no llega a healthy, vuelve a la imagen anterior y marca la nueva como
#      mala, para no reintentarla en cada ciclo.
#
# Rollback manual: poner IMAGE_TAG=sha-<commit> en /opt/nmpalavecino-site/.env
# Forzar una revisión: sudo systemctl start nmpalavecino-update.service
# Logs: journalctl -u nmpalavecino-update.service
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

APP_DIR=/opt/nmpalavecino-site
STATE_DIR=/var/lib/nmpalavecino
CONTAINER=nmpalavecino
BAD_IMAGES="$STATE_DIR/bad-images"
HEALTH_TRIES=18 # × 10 s = 3 min

cd "$APP_DIR"

# Una sola ejecución a la vez
exec 9>"$STATE_DIR/lock"
flock -n 9 || exit 0

IMAGE=$(docker compose config --images | head -n1)
before=$(docker inspect -f '{{.Image}}' "$CONTAINER" 2>/dev/null || echo none)

docker compose pull --quiet
new=$(docker image inspect -f '{{.Id}}' "$IMAGE")

[ "$new" = "$before" ] && exit 0
if [ -f "$BAD_IMAGES" ] && grep -qxF "$new" "$BAD_IMAGES"; then
  exit 0
fi

echo "Nueva imagen para $IMAGE: ${new:7:12} (antes ${before:7:12}). Desplegando…"
docker compose up -d --remove-orphans

for i in $(seq 1 "$HEALTH_TRIES"); do
  status=$(docker inspect -f '{{.State.Health.Status}}' "$CONTAINER" 2>/dev/null || echo missing)
  if [ "$status" = "healthy" ]; then
    echo "✅ Deploy OK: ${new:7:12} healthy tras $((i * 10)) s"
    docker image prune -f >/dev/null
    exit 0
  fi
  sleep 10
done

echo "❌ ${new:7:12} no quedó healthy. Logs del contenedor:"
docker logs --tail 40 "$CONTAINER" 2>&1 || true
echo "$new" >> "$BAD_IMAGES"

if [ "$before" != "none" ]; then
  echo "↩️  Rollback a ${before:7:12}"
  docker tag "$before" "$IMAGE"
  docker compose up -d --remove-orphans
fi
exit 1
