# ⚡ Invitación de 4 años de Genaro — Héroes en Pijamas

Invitación web interactiva, mobile-first y lista para desplegar en **GitHub Pages**.

## 🎵 Agregar la música de Héroes en Pijamas
1. Copiá el archivo MP3 de la canción en:
   `assets/audio/heroes-en-pijamas.mp3`
2. Listo: al tocar **"Abrir Invitación"**, la música comienza automáticamente y se puede pausar/reactivar desde el botón flotante. *(Si el archivo aún no está, reproduce una melodía sintetizada de respaldo).*

## 🚀 Desplegar en GitHub Pages
1. Creá un repositorio público en GitHub (ej. `invitacion-genaro`).
2. Actualizá las etiquetas `og:image` y `twitter:image` en `index.html` con la URL absoluta de GitHub Pages para que **WhatsApp** muestre la tarjeta de vista previa:
   ```html
   <meta property="og:image" content="https://TU-USUARIO.github.io/invitacion-genaro/assets/img/og-genaro.jpg" />
   ```
3. Subí el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Invitación 4 años de Genaro"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/invitacion-genaro.git
   git push -u origin main
   ```
4. En GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.

## ✨ Tip extra: saludos personalizados
Podés mandar el link normal o agregar `?para=Familia+Perez` al final de la URL para que la pantalla inicial salude personalmente a cada invitado.
