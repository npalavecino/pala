# Deploy en el VPS (modelo pull)

GitHub **no** se conecta al servidor. El pipeline publica la imagen en ghcr.io
(solo si pasó build, escaneos y tests) y el VPS la descarga solo.

```
GitHub Actions ──push──▶ ghcr.io ◀──pull cada 60 s── VPS (usuario deploy, timer systemd)
       │                                                 │
       └──── verifica /api/version en producción ◀───────┘
```

## Piezas en el servidor

| Ruta | Dueño · permisos | Qué es |
|---|---|---|
| `/opt/nmpalavecino-site/docker-compose.yml` | `root:deploy` 640 | Copia de `docker-compose.yml` del repo |
| `/opt/nmpalavecino-site/.env` | `root:deploy` 640 | `RESEND_API_KEY`, `CONTACT_*`, `IMAGE_TAG` opcional |
| `/opt/nmpalavecino-site/.docker/` | `deploy` 700 | Login de ghcr.io (token de solo lectura) |
| `/usr/local/bin/nmpalavecino-update` | `root` 755 | `nmpalavecino-update.sh` |
| `/etc/systemd/system/nmpalavecino-update.{service,timer}` | `root` 644 | Ejecución cada minuto, con sandbox |
| `/var/lib/nmpalavecino/` | `deploy` 750 | Estado: lock e imágenes marcadas como malas |

El usuario `deploy` es de sistema: sin contraseña, sin shell, sin SSH y sin sudo.
Pertenece al grupo `docker` (necesario para gestionar el contenedor), lo que
equivale a root local; por eso no tiene ninguna forma de acceso remoto.

## Operación

```bash
# Estado y próximos runs
systemctl list-timers nmpalavecino-update.timer
journalctl -u nmpalavecino-update.service -n 50

# Forzar una revisión ahora
sudo systemctl start nmpalavecino-update.service

# Rollback a un commit concreto
echo 'IMAGE_TAG=sha-1a2b3c4' | sudo tee -a /opt/nmpalavecino-site/.env
sudo systemctl start nmpalavecino-update.service
# (quitar la línea para volver a seguir `latest`)

# Renovar el token de ghcr.io (classic PAT, solo scope read:packages)
sudo -u deploy DOCKER_CONFIG=/opt/nmpalavecino-site/.docker \
  docker login ghcr.io -u npalavecino
```

## Instalar o actualizar los archivos

Desde una copia del repo en el servidor, o copiando los archivos:

```bash
sudo install -m 755 -o root -g root deploy/vps/nmpalavecino-update.sh /usr/local/bin/nmpalavecino-update
sudo install -m 644 -o root -g root deploy/vps/nmpalavecino-update.service deploy/vps/nmpalavecino-update.timer /etc/systemd/system/
sudo install -m 640 -o root -g deploy docker-compose.yml /opt/nmpalavecino-site/docker-compose.yml
sudo systemctl daemon-reload
sudo systemctl enable --now nmpalavecino-update.timer
```
