# REELS — Estudio 2D Vectorial (Remotion + Render en la Nube)

Estructura profesional de producción 9:16 (`1080×1920`, `30 fps`) en **React + SVG Vectorial puro con Remotion**.
- **Sin Three.js / WebGL pesado:** Render ultrarrápido y nítido en servidores CPU de **Claude Code Cloud**.
- **Orden de capas exacto al píxel:** Cero bugs de clipping de mesas o bordes 3D.

## Estructura de carpetas
```text
REELS/
├── CLAUDE.md                # Instrucciones de mínimo consumo de tokens para Claude Cloud
├── render_cloud.sh          # Script 1-clic para renderizar en la nube
├── public/audio/            # Pistas de audio sincronizadas
├── scripts/render_stills.mjs# Generador local de contact sheets de QA
└── src/
    ├── components/          # Librería reutilizable: Characters, Props2D, Camera2D, Subtitles
    └── videos/
        └── ref01_cien_mil/  # Episodio piloto 1:1 (2,140 frames, 71.33s)
```

## Prompt de 1 línea para Claude Code en la nube (ahorro ~98% tokens)
> `No edites ningún archivo. Ejecuta bash render_cloud.sh y entrégame el MP4 final listo para descargar.`
