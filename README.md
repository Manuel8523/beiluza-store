# BeiluZa Store — Cloudflare Workers

Sitio de BeiluZa Store con catálogo, imágenes, formulario de pedidos por WhatsApp y consulta de nickname de Free Fire por UID.

## Estructura del proyecto

- `wrangler.jsonc`: configuración de Cloudflare Workers; debe permanecer en la raíz del repositorio.
- `src/worker.js`: endpoint de servidor para consultar el nickname.
- `public/index.html`: página web.
- `public/assets/`: banner e imágenes de productos.

## Publicación en Cloudflare

El proyecto está preparado para desplegarse desde el repositorio conectado a Cloudflare Workers & Pages.

- Root directory: `/` (raíz del repositorio).
- Build command: dejar vacío.
- Deploy command: `npx wrangler deploy`.
- El archivo `wrangler.jsonc` debe estar en la raíz, no dentro de `public`.

El Worker sirve los archivos estáticos de `public/` y atiende la consulta de UID en `/api/player`.

## Probar la consulta de nickname

Después del despliegue, abre esta dirección usando tu dominio de Cloudflare:

`https://TU-DOMINIO/api/player?uid=1919368681`

La respuesta correcta tiene esta forma:

```json
{
  "uid": "1919368681",
  "nickname": "Nickname del jugador",
  "region": "SAC"
}
```

La consulta usa `api2.nftoken.info`: intenta `/checkbanned`, `/player-info` y, como último respaldo, `/get` con la región `SAC`. No requiere que publiques una clave API en el navegador. Es un servicio externo de terceros, por lo que puede estar temporalmente fuera de línea. Si no responde, el cliente puede escribir su nickname y confirmarlo por WhatsApp.

## Catálogo incluido

- 30 opciones de diamantes normales e ilimitados.
- 6 promociones de diamantes, con aviso de uso único por monto y cuenta y verificación manual por WhatsApp.
- 10 paquetes de fragmentos universales.
- 6 paquetes de cajitas evolutivas.
- 5 productos adicionales: Pase Booyah, Paquete de nivel, membresía mensual, semanal y semanal básica.

Los pedidos se preparan para WhatsApp. La página no cobra ni ejecuta recargas automáticamente.

## Datos de contacto

- Nombre comercial: BeiluZa Store.
- WhatsApp: +51 962 798 004.
- TikTok: `@beiluza`.
- Región de respaldo para consulta: `SAC`.

## Nota de marca

BeiluZa Store es una tienda independiente y no está afiliada ni respaldada por Garena. Los nombres y marcas de Free Fire pertenecen a sus respectivos titulares.
