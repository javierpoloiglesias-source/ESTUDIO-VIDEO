# Estudio de vídeo

Convierte una canción MP3 y una carpeta de imágenes (1.jpg, 2.jpg, 3.jpg…) en un vídeo MP4 animado de 1920x1080 para YouTube. El vídeo dura exactamente lo mismo que la canción y el tiempo se reparte a partes iguales entre las imágenes.

Todo se procesa en tu ordenador, dentro del navegador: tus archivos no se suben a ningún sitio.

## Cómo usarla

1. Abre `index.html` en **Google Chrome** o **Microsoft Edge** (o la dirección de GitHub Pages, si está activada).
2. **Canción**: sube el MP3.
3. **Imágenes**: sube la carpeta o las imágenes. Se ordenan por número (1, 2, 3… 10, 11), no alfabéticamente. Si pones un clip `3.mp4`, se usa en lugar de `3.jpg`.
4. **Crear vídeo**: elige el estilo y pulsa *Crear vídeo*. Al terminar, *Descargar MP4*.

## Efectos

- Estilos: **Mágico infantil** (máximo dinamismo), **Cinemático** y **Suave**.
- 12 movimientos de cámara: zoom, paneos, giros suaves, empujes y vaivén.
- 13 transiciones (estrella, corazón, burbujas, círculo, reloj, barrido rápido, deslizamiento, destello, giro, zoom, diagonal y fundido) sin repetir dos seguidas.
- Destellos y burbujas de luz, luces cálidas de cine y movimiento al ritmo de la música (cada uno se puede desactivar).
- Las imágenes verticales se muestran enmarcadas sobre un fondo desenfocado o con un barrido a pantalla completa.

## Para desarrolladores

`index.html` es un único archivo autónomo. El código fuente está en `src/app.html`; para regenerarlo:

```
npm install
npm run build
```

Usa WebCodecs (H.264 + AAC, con Opus como alternativa) y [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) (MIT).
