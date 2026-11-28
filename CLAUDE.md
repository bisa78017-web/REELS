# CLAUDE.md — Modo Granja de Render (Consumo Mínimo de Tokens)

Este repositorio ya viene **100% diseñado, programado y verificado visualmente** desde el estudio local.
Tu único rol en la nube cuando el usuario te lo pida es ejecutar el render final del video sin reescribir código.

## Regla estricta
- **NO modifiques ningún archivo dentro de `src/` ni `public/`** salvo que el usuario pida un cambio específico.
- **NO inspecciones todo el proyecto ni ejecutes pruebas extra innecesarias.**
- Para renderizar la composición solicitada, ejecuta únicamente:
  ```bash
  bash render_cloud.sh
  ```
  (o `bash render_cloud.sh <CompositionId>` si el usuario indica otro ID).
- Cuando termine, muestra únicamente la ruta del `.mp4` generado, su duración y tamaño, y entrégalo listo para descargar.
