#!/bin/bash
# deploy.sh — usar desde la VPS para deploy manual
# Uso: ./deploy.sh

set -e

CONTAINER="nmpalavecino"
PROJECT_DIR="$HOME/projects/nmpalavecino-site"
IMAGE="ghcr.io/npalavecino/nmpalavecino-site:latest"

echo "🚀 Iniciando deploy de nmpalavecinov.com..."
echo "────────────────────────────────────────"

cd "$PROJECT_DIR"

echo "📦 Pulling imagen nueva..."
docker compose pull

echo "🔄 Reiniciando contenedor..."
docker compose up -d --remove-orphans

echo "⏳ Esperando que el contenedor esté healthy..."
sleep 10

STATUS=$(docker inspect --format='{{.State.Health.Status}}' "$CONTAINER" 2>/dev/null || echo "not-found")

if [ "$STATUS" = "healthy" ]; then
  echo "✅ Deploy exitoso — $(date)"
  echo "🌐 https://nmpalavecinov.com"
elif [ "$STATUS" = "not-found" ]; then
  echo "⚠️  Contenedor no encontrado"
  exit 1
else
  echo "❌ Contenedor con status: $STATUS"
  docker logs "$CONTAINER" --tail=30
  exit 1
fi

echo "🧹 Limpiando imágenes viejas..."
docker image prune -f

echo "────────────────────────────────────────"
docker ps --filter "name=$CONTAINER" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
