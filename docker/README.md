# Self-hosted Suils on `avatars.suils.es`

`docker-compose` stack that runs the avatar **API**, the **editor** and the
**docs** from this repo behind one internal nginx gateway.

This server is **Plesk for Windows** with Docker running inside **WSL2**, so the
public entry point is **IIS** (not nginx). The chain is:

```
Internet ──TLS──> IIS / Plesk (avatars.suils.es) ──reverse proxy──> http://localhost:8181
                                                                     (WSL->Windows portproxy)
                                                                          │
                                                              WSL2 Docker: web (nginx :80)
                                                                ├── /          -> api:3000  (avatars)
                                                                ├── /editor/   -> static editor
                                                                └── /docs/     -> static docs
```

The gateway publishes on **0.0.0.0:8181** inside WSL. The existing
`sync-wsl-portproxy.ps1` task auto-bridges published Docker ports to Windows
`localhost`, so `http://localhost:8181` works from Windows within ~2 min. IIS
then reverse-proxies the subdomain to it (`web.config`), and Plesk handles TLS.

## 1. Build & run (inside WSL)

```sh
# from Windows, in WSL Ubuntu-24.04:
cd /mnt/d/Documents/avatarcustom
docker compose build          # first build is slow (builds editor + docs)
docker compose up -d
docker compose ps             # api + web should be healthy
curl -s http://localhost:8181/healthz          # ok
curl -sI http://localhost:8181/lorelei/svg?seed=Felix   # 200 image/svg+xml
```

Defaults live in `docker-compose.yml` (`GATEWAY_BIND=0.0.0.0`,
`GATEWAY_PORT=8181`, `PUBLIC_BASE_URL=https://avatars.suils.es`). Override with a
local `.env` (see `.env.example`) if needed.

## 2. Port bridge WSL -> Windows (automatic)

`/usr/local/bin/wsl-fwd-state.sh` (cron, every minute) lists published Docker
ports; the **WSL2 Portproxy Sync** scheduled task then creates the matching
`netsh portproxy` so `localhost:8181` reaches the container from Windows. Nothing
to do manually — just confirm:

```powershell
# from Windows
netsh interface portproxy show all | findstr 8181
(Invoke-WebRequest http://localhost:8181/healthz -UseBasicParsing).Content   # ok
```

## 3. Reverse proxy in IIS (per domain)

The document root of `avatars.suils.es` is `C:\Inetpub\vhosts\suils.es\avatars.suils.es`.
Drop a `web.config` there that proxies everything to the container (ARR + URL
Rewrite are already enabled server-wide):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="ReverseProxyToDocker" stopProcessing="true">
          <match url="(.*)" />
          <action type="Rewrite" url="http://localhost:8181/{R:1}" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
  <system.web>
    <compilation tempDirectory="C:\Inetpub\vhosts\suils.es\tmp" />
  </system.web>
</configuration>
```

You can also add `avatars.suils.es -> 8181` to the `$mapping` in
`D:\plesk-migration\scripts\deploy\apply-iis-reverse-proxies.ps1` to keep it
reproducible. Issue/renew the Let's Encrypt cert for the subdomain in Plesk
(SSL/TLS Certificates) as usual.

## 4. Use it

```
https://avatars.suils.es/lorelei/svg?seed=Felix
https://avatars.suils.es/lorelei/png?seed=Jane&size=256&backgroundColor=b6e3f4
https://avatars.suils.es/bottts/json?seed=Robot
https://avatars.suils.es/styles      # all styles (JSON)
https://avatars.suils.es/editor/      # visual editor
https://avatars.suils.es/docs/        # documentation
```

Formats: `svg` (default), `png`, `jpg`, `jpeg`, `webp`, `avif`, `json`. Any style
option works as a query parameter; list options are comma-separated. Raster size
is capped by `MAX_SIZE` (default 1024).

## Operations

```sh
cd /mnt/d/Documents/avatarcustom
docker compose logs -f api        # API logs
docker compose up -d --build      # rebuild after pulling repo changes
docker compose down               # stop
```

- To drop docs or editor, remove their `build`/`COPY` lines in
  `docker/web.Dockerfile` and the matching `location` block in
  `docker/nginx/gateway.conf`.
- The avatar catalogue is the 175 Suils styles in `apps/api/src/custom/`.
```
