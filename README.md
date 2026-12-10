[README.md](https://github.com/user-attachments/files/36149817/README.md)
BEILUZA STORE — VERSIÓN ACTUALIZADA PARA NETLIFY

CONTENIDO
- public/index.html: tienda actualizada con diseño adaptable, catálogo y formulario de pedidos.
- netlify/functions/player.js: función existente para consultar UID en región SAC. Se conserva el proveedor y el uso de la variable secreta.
- netlify.toml: configuración de Netlify.

ANTES DE PUBLICAR
1. En Netlify, conserva la variable de entorno SIAMBHAU_API_KEY con tu clave actual.
2. No pegues la clave API en index.html ni en player.js.
3. El proyecto debe publicarse desde la raíz de esta carpeta.
4. Build command: vacío.
5. Publish directory: public.
6. Functions directory: netlify/functions (ya definido en netlify.toml).

PUBLICACIÓN RECOMENDADA
- Actualiza los archivos de tu repositorio de GitHub con el contenido de esta carpeta.
- Mantén la carpeta netlify/functions y el archivo netlify.toml.
- Haz commit y push.
- Netlify debería iniciar el nuevo deploy automáticamente si el repositorio está conectado.

PRUEBA DE UID
Después de publicar, abre:
https://TU-SITIO.netlify.app/.netlify/functions/player?uid=TU_UID

La consulta usa el servicio comunitario configurado actualmente y puede depender de su disponibilidad. Si falla, el cliente puede escribir su nickname manualmente y continuar por WhatsApp.

FUNCIONES DE LA TIENDA
- Catálogo: 30 paquetes de diamantes normales, 6 promociones, 10 paquetes de fragmentos, 6 paquetes de cajitas y 5 otros productos.
- Los pedidos se preparan y se envían a WhatsApp; la página no procesa pagos ni recargas automáticamente.
- Las promociones se verifican manualmente por WhatsApp.
- Consulta de nickname con región SAC.
