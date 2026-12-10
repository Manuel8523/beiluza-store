[README.md](https://github.com/user-attachments/files/36154662/README.md)
# BeiluZa Store — sitio web para Netlify

## Contenido
- `public/index.html`: página principal de la tienda.
- `public/assets/`: imágenes de productos, banner, perfil de TikTok y favicon.
- `netlify/functions/player.js`: consulta de UID/nickname en región SAC.
- `netlify.toml`: configuración de publicación y funciones de Netlify.

## Publicación
Este proyecto está configurado para desplegarse desde la raíz del repositorio en Netlify. La carpeta publicada es `public` y las funciones se leen desde `netlify/functions`.

## Variable de entorno necesaria
En Netlify configura `SIAMBHAU_API_KEY` con la clave API del proveedor de consulta de UID. No coloques esa clave dentro del HTML ni la publiques en GitHub.

## Importante
Conserva `netlify/functions/player.js`, `netlify.toml` y la variable `SIAMBHAU_API_KEY` al actualizar el sitio. La página consulta `/.netlify/functions/player?uid=...` y envía los pedidos a WhatsApp `+51 962 798 004`.
