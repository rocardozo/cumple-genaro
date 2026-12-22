# ⚡ Invitación Interactiva — Cumpleaños 4 Años de Genaro (Héroes en Pijamas)

Invitación web **mobile-first**, interactiva y personalizada para el cumpleaños N.º 4 de **Genaro**, desplegada de forma gratuita en **GitHub Pages**.

🌐 **Sitio en vivo:** https://rocardozo.github.io/cumple-genaro/

---

## ✨ Funcionalidades implementadas

* **Pantalla de bienvenida (*Splash Screen*):** portal temático *"¡Misión Secreta!"* con avatar animado de Genaro, soporte de saludo personalizado por URL (`?para=Familia+Perez`), explosión de confeti en colores de Héroes en Pijamas y activación de la música al tocar *"Abrir Invitación"*.
* **Protagonista animado (Video Hero):** video en loop (`autoplay`, `muted`, `playsinline`) de Genaro transformándose en Catboy con fondo nocturno de superhéroes.
* **Ambiente animado:** cielo estrellado en `<canvas>`, ciudad nocturna vectorial en SVG con ventanas parpadeantes y motor de confeti interactivo (botón flotante + toque en el video).
* **Cuenta regresiva en tiempo real:** configurada en zona horaria Argentina (`-03:00`) hasta el **19/01/2027 a las 19:00 hs**, con estado especial al llegar el día.
* **Ubicación y agenda:** datos completos del salón (**Punto Diversión Salta**, Marcelo T. de Alvear 427), mapa embebido de Google Maps, botón directo *"Cómo llegar"*, enlace a **Google Calendar** y generación client-side de archivo **`.ics`** para Apple Calendar / Outlook.
* **Galería de fotos tipo Polaroid:** carrusel deslizable (*scroll-snap*) con 8 fotos optimizadas del crecimiento de Genaro, puntos indicadores y visor **Lightbox** a pantalla completa.
* **Confirmación de asistencia (RSVP):** formulario liviano que arma y abre automáticamente el mensaje de confirmación por **WhatsApp**.
* **Música de fondo:** reproducción de `heroes-en-pijamas.mp3` con botón flotante play/pause, barras de ecualizador animadas y melodía de respaldo vía **Web Audio API**.
* **Vista previa para WhatsApp (Open Graph):** metadatos `og:title`, `og:description`, `og:image` (`1200×630`) y `twitter:card` apuntando a una tarjeta personalizada con Genaro.

---

## 🛠️ Tecnologías utilizadas

### Producción (Sitio Web en GitHub Pages)
Se eligió una arquitectura **sin frameworks ni paso de build** para lograr carga instantánea en redes móviles, cero mantenimiento y despliegue directo desde la rama `main`:

* **HTML5 semántico:** estructura accesible (`aria-modal`, `aria-live`, `figure`/`figcaption`) y meta tags Open Graph / Twitter Card.
* **CSS3 moderno:** Custom Properties (`:root`), Flexbox, CSS Grid, *glassmorphism* (`backdrop-filter`), `scroll-snap`, animaciones `@keyframes` y soporte para `prefers-reduced-motion`.
* **JavaScript (ES6+ Vanilla):**
  * **Canvas 2D API:** campo de estrellas animadas y sistema de partículas de confeti con física básica.
  * **IntersectionObserver API:** animaciones suaves de aparición al scrollear (*scroll reveal*).
  * **Web Audio API:** sintetizador liviano de respaldo en caso de que el MP3 no pueda reproducirse.
  * **Blob / ObjectURL API:** descarga dinámica del evento `.ics` sin servidor.
* **Google Fonts:** tipografías `Fredoka` (títulos) y `Nunito` (lectura).

### Procesamiento de Media (Offline / Desarrollo)
Herramientas utilizadas durante la producción para optimizar peso (~2 MB totales en el repo) y calidad visual:

* **Python 3 + MediaPipe (`ImageSegmenter`):** segmentación cuadro por cuadro combinando los modelos `selfie_segmenter` y `selfie_multiclass_256x256` para recortar a Genaro del fondo original.
* **OpenCV (`cv2`) + NumPy:**
  * Rescate por rango HSV del traje azul de Catboy y preservación del efecto de remolino cian brillante sobre un fondo nocturno animado de superhéroes.
  * Retoque fotográfico en la foto de egresado de Sala de 3: eliminación de reflejos de folio plástico mediante *inpainting* (algoritmo Telea), restauración de punto negro, calibración cálida en espacio de color **LAB** y micro-contraste (*unsharp mask*).
* **Pillow (PIL):** redimensionamiento Lanczos, rotación, compresión JPEG progresiva y generación programática de la tarjeta Open Graph (`og-genaro.jpg`, `1200×630`) y el ícono (`favicon.png`, `192×192`).
* **FFmpeg (`libx264`):** codificación H.264 (`Main` profile, `yuv420p`, `-movflags +faststart`, sin pista de audio) para máxima compatibilidad de autoplay en iOS Safari y Android Chrome.
* **yt-dlp:** extracción y conversión de la canción de Héroes en Pijamas a MP3 (`128 kbps`, ~646 KB).

---

## 📁 Estructura del proyecto

```text
invitacion-Genaro/
├── index.html                        # Estructura, metadatos Open Graph y contenido
├── styles.css                        # Estilos mobile-first, animaciones y tema nocturno
├── app.js                            # Lógica: estrellas, confeti, música, countdown, galería, .ics y RSVP
├── .gitignore                        # Excluye fotos/ originales y gif_genaro.mp4 sin optimizar
├── README.md                         # Documentación del proyecto
└── assets/
    ├── audio/
    │   └── heroes-en-pijamas.mp3     # Música de fondo (128 kbps)
    ├── video/
    │   └── genaro-catboy.mp4         # Video hero optimizado con fondo nocturno
    └── img/
        ├── favicon.png               # Ícono del sitio (192x192)
        ├── genaro-catboy-poster.jpg  # Poster del video y avatar del splash
        ├── og-genaro.jpg             # Tarjeta de vista previa para WhatsApp (1200x630)
        └── galeria/
            ├── 01-bebe.jpg
            ├── 02-peque.jpg
            ├── 03-tobogan.jpg
            ├── 04-elegante.jpg
            ├── 05-pijama.jpg
            ├── 06-juegos.jpg
            ├── 07-aventuras.jpg
            └── 08-sala-de-3.jpg
```

> **Nota sobre privacidad y peso:** Los archivos originales (`fotos/` y `gif_genaro.mp4`) están ignorados en `.gitignore` para mantener el repositorio liviano y publicar únicamente las imágenes optimizadas seleccionadas.

---

## 🔧 Cómo editar o personalizar en el futuro

* **Fecha / hora de la cuenta regresiva y WhatsApp de confirmación:** editar `EVENT_DATE` y `WHATSAPP_NUMBER` al inicio de `app.js`.
* **Textos del evento, dirección, enlaces de Maps/Calendar o fotos de la galería:** editar directamente en `index.html`.
* **Saludos personalizados por invitado:** agregar `?para=Nombre` al final del enlace, por ejemplo:
  `https://rocardozo.github.io/cumple-genaro/?para=Familia+Perez`

---

## 🚀 Desarrollo local y Deploy

### Probar localmente
```bash
python3 -m http.server 8099
```
Luego abrir `http://localhost:8099/`.

### Publicar cambios en GitHub Pages
El repositorio remoto usa el alias SSH personal configurado en `~/.ssh/config` (`github.com-personal`):

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

GitHub Pages despliega automáticamente la rama `main` (carpeta raíz `/`) en **https://rocardozo.github.io/cumple-genaro/** en ~1 minuto.
