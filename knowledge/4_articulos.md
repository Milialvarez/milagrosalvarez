# Artículos y Contenido Técnico

## Guía de Observabilidad y Diagnóstico de Errores con NestJS, Docker y AWS CloudWatch
Artículo escrito por Milagros Alvarez y publicado en LinkedIn en octubre de 2026.
Enlace: https://www.linkedin.com/pulse/gu%C3%ADa-de-observabilidad-y-diagn%C3%B3stico-errores-con-nestjs-alvarez-z1sgf/

Resumen: explica cómo pasar del console.log local a un logging estructurado en producción con NestJS. Propone reemplazar el logger por defecto por Winston (con nest-winston), emitir logs en JSON por stdout/stderr y dejar que Docker transporte los logs a AWS CloudWatch. Muestra cómo generar un Request ID con AsyncLocalStorage para tener contexto en cada log y cómo diagnosticar un error a partir de ese requestId usando Log Groups, Live Tail y Logs Insights de CloudWatch. Sigue el enfoque de 12-Factor App (logs como streams).
Temas: NestJS, Winston, AsyncLocalStorage, Docker, AWS CloudWatch, observabilidad, diagnóstico de errores.
