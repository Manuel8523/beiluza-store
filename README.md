# BeiluZa Store — Proyecto Netlify

Proyecto estático listo para desplegar en Netlify. Incluye el catálogo de productos, imágenes aportadas para la tienda, formulario de pedidos por WhatsApp y una función de servidor para consultar el nickname de Free Fire por UID.

## Estructura

- `public/index.html`: página de la tienda.
- `public/assets/`: banner y fotografías de los productos.
- `netlify/functions/player.js`: consulta de UID mediante FreeFireApi.
- `netlify.toml`: configuración de publicación y funciones.

## Configuración en Netlify

1. En **Site configuration → Environment variables**, crea o conserva esta variable:
   - **Key:** `SIAMBHAU_API_KEY`
   - **Value:** tu SubApiKey de FreeFireApi.
   - Marca **Contains secret values**.
   - Asegúrate de que esté disponible para **Functions** y **Runtime**. Para el sitio publicado, el valor debe estar definido en **Production**.
2. No escribas la clave en `index.html`, en `player.js` ni en ningún archivo público.
3. Sube el contenido de esta carpeta a tu repositorio conectado con Netlify o publica el ZIP manualmente.
4. Configuración de build:
   - **Build command:** dejar vacío.
   - **Publish directory:** `public`.
   - **Functions directory:** `netlify/functions` (ya configurado en `netlify.toml`).
5. Después de cambiar la variable de entorno, vuelve a desplegar el sitio para que la función la reciba.

## Probar la consulta de UID

Una vez publicado, abre esta dirección sustituyendo el dominio y UID:

`https://TU-SITIO.netlify.app/.netlify/functions/player?uid=1919368681`

La respuesta correcta tiene esta forma:

```json
{
  "uid": "1919368681",
  "nickname": "Nickname del jugador",
  "region": "SAC"
}
```

La función consulta el endpoint `GET /freefireinfo/bhau` del proveedor con `uid`, `region=SAC` y `key`, usando la dirección base publicada en su documentación. La clave se envía desde el servidor y no se entrega al navegador. Si el servicio externo falla, el cliente puede escribir su nickname manualmente.

## Catálogo incluido

- 30 opciones de diamantes normales e ilimitados, incluyendo los paquetes originales y las combinaciones indicadas.
- 6 promociones de diamantes, con aviso de uso único por monto y verificación manual por WhatsApp.
- 10 paquetes de fragmentos universales.
- 6 paquetes de cajitas evolutivas.
- 5 productos adicionales: Pase Booyah, Paquete de nivel, membresía mensual, semanal y semanal básica.

Los pedidos se preparan para WhatsApp. Esta página no cobra ni ejecuta recargas automáticamente.

## Datos de contacto configurados

- Nombre comercial: BeiluZa Store.
- WhatsApp: +51 962 798 004.
- TikTok: `@beiluza`.
- Región para la consulta de UID: `SAC`.

## Nota de marca

BeiluZa Store es independiente y no está afiliada ni respaldada por Garena. Los nombres y marcas de Free Fire pertenecen a sus respectivos titulares.
