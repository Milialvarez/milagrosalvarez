---
title: Guía de Observabilidad y Diagnóstico de Errores con NestJS, Docker y AWS CloudWatch
description: Un recorrido técnico sobre logging estructurado, inyección de contexto, telemetría y trazabilidad sin acoplar la lógica de negocio a la infraestructura.
date: 2026-10-23
platform: LinkedIn
linkedin: https://www.linkedin.com/pulse/gu%C3%ADa-de-observabilidad-y-diagn%C3%B3stico-errores-con-nestjs-alvarez-z1sgf/
cover: /articles/observabilidad-portada.jpg
tags: NestJS, Winston, Docker, AWS CloudWatch, Observabilidad
---

Si existe una herramienta a la que todo desarrollador recurre en su entorno local, es el `console.log` (o su equivalente para otros lenguajes). Para cazar un `undefined`, validar un payload o entender un error no gestionado, ensuciar el código temporalmente funciona. Pero, ¿qué sucede cuando se deja de estar en la comodidad del entorno local y se deben buscar los errores en producción? Esa visibilidad directa desaparece.

Buscar errores en producción usando texto plano resulta poco práctico e ineficiente. Hoy en día las aplicaciones requieren separar dos responsabilidades: la ejecución de la lógica de negocio y el registro de la actividad mediante la generación de logs.

En esta guía se abordará cómo estructurar logs limpios y profesionales en NestJS y cómo aprovechar herramientas de AWS como CloudWatch Log Groups, Live Tail y Logs Insights para diagnosticar y solucionar errores en tiempo récord.

## Logging estructurado en NestJS

Un log en producción no es un mensaje para que el desarrollador lo lea hoy; es evidencia estructurada para el sistema de diagnóstico de mañana. Una arquitectura de observabilidad mínima necesita resolver, al menos, estas preguntas:

- ¿Cómo sabemos qué peticiones HTTP específicas generaron un error en la base de datos si hay 50 usuarios interactuando al mismo tiempo?
- ¿Cómo evitamos que datos sensibles (contraseñas, tarjetas de crédito) queden expuestos para siempre en los registros de la nube?
- ¿Quién se encarga de enviar los logs a AWS sin que nuestra aplicación Node.js se quede bloqueada esperando la respuesta de la red?
- ¿Cómo buscamos un error específico entre millones de eventos sin tener que descargar gigabytes de archivos de texto?

Para resolver esto, el primer paso es abandonar el logger por defecto de NestJS (que nos brinda texto plano y se queda corto para un ambiente de producción) y adoptar una librería como Winston (`nest-winston`). El objetivo es simple: garantizar que cada evento sea un objeto JSON estructurado. Las máquinas (como AWS) son excelentes filtrando JSON, pero pésimas leyendo texto humano.

## El ciclo de vida de un log: de la petición a la nube

El flujo actual separa la recolección, el formato y el transporte. La aplicación solo se preocupa por emitir JSON al flujo estándar, y la infraestructura se encarga del resto.

El recorrido simplificado es el siguiente:

1. El cliente realiza una petición HTTP al backend.
2. Un middleware (o interceptor) intercepta la llamada, genera un Request ID único y lo inyecta en el contexto de ejecución mediante `AsyncLocalStorage`.
3. Durante el ciclo de vida del request, cualquier servicio inyecta el `NestLoggerService` centralizado.
4. Al emitir un evento (por ejemplo, un `logger.error`), Winston enriquece el JSON con el timestamp, el nivel y el Request ID del contexto.
5. Antes de salir, una capa de sanitización enmascara automáticamente campos críticos en el body o headers.
6. La aplicación escupe el JSON final a `stdout` (información) o `stderr` (errores).
7. A nivel de contenedor, el agente de Docker (o un OpenTelemetry Collector auxiliar) captura esos streams y los transmite de forma asíncrona hacia AWS CloudWatch.

![Diagrama del flujo de un log: petición del cliente, NestJS emitiendo JSON a stdout dentro de un contenedor Docker, captura por el agente de Docker u OpenTelemetry y almacenamiento en AWS CloudWatch](/articles/observabilidad-flujo.png)

## La aplicación no debe conocer sus propios logs

Al trabajar con aplicaciones contenerizadas, la metodología 12-Factor App establece una regla estricta: la aplicación no debe preocuparse por enrutar ni almacenar su flujo de salida. No debe escribir archivos `.log` en disco ni gestionar políticas de rotación.

El contenedor de NestJS es completamente ignorante de AWS. Su único contrato es con la salida estándar de la consola. En un entorno local, Docker Compose captura estos eventos y los muestra en la terminal. En producción (AWS ECS o EKS), el orquestador lee los flujos de `stdout`/`stderr` y los retransmite al destino configurado. Esta separación evita que un cuello de botella en la red hacia CloudWatch degrade el rendimiento o tire abajo la aplicación Node.js.

## Niveles con semántica clara

No todos los eventos de la aplicación tienen la misma importancia. Si mezclamos avisos secundarios con errores graves, creamos un desorden que nos impide ver las fallas reales. Por eso, el sistema sigue una jerarquía bien definida:

- **error:** fallos críticos o excepciones no controladas. Requieren atención inmediata porque el usuario no pudo completar su acción (por ejemplo, caídas de base de datos o errores 500).
- **warn:** anomalías que el sistema pudo tolerar. El flujo no se detuvo, pero algo no salió del todo bien (por ejemplo, se agotaron los reintentos de una API externa, pero se usó un valor por defecto).
- **info:** eventos clave que marcan hitos del negocio (por ejemplo, "Petición procesada con éxito" o "Usuario registrado").
- **debug:** trazas detalladas exclusivas para entornos de desarrollo (Dev/Staging). Sirven para inspeccionar payloads complejos, pero deben apagarse en producción para ahorrar costos.

## Observar y diagnosticar en CloudWatch

Una vez que los contenedores envían sus JSON a la nube, AWS CloudWatch asume el rol de panel central. Para un desarrollador nuevo en la nube, es útil entender cómo se organiza la información aquí:

- **Log Group (la carpeta principal):** agrupa todos los eventos de un servicio específico (por ejemplo, `/aws/ecs/mi-backend`).
- **Log Stream (el archivo):** aísla la secuencia de eventos de un contenedor o réplica individual. Si tienes 3 instancias de tu app corriendo, tendrás 3 Log Streams dentro del Log Group.

Cuando surge un error en un entorno de pruebas (staging o beta) y necesitás la rapidez de tu terminal local, la función **Live Tail** de AWS te permite ver los logs en pantalla al instante, conforme van sucediendo.

Sin embargo, el beneficio principal de guardar los logs en formato JSON se nota al utilizar **CloudWatch Logs Insights**. En lugar de revisar archivos larguísimos o hacer búsquedas difíciles, Insights te deja filtrar y consultar tus registros con comandos muy parecidos al lenguaje SQL:

```text
fields @timestamp, level, context, message, requestId
| filter level = "error"
| sort @timestamp desc
| limit 20
```

¿Qué hace esta consulta? Le pide a AWS que muestre la hora, el nivel, el mensaje y el ID de usuario únicamente para las peticiones con errores que incluyan la palabra timeout, ordenadas de la más reciente a la más antigua. Si ya conocés SQL, la sintaxis te resultará muy intuitiva; pero para quienes prefieren no escribir código, AWS CloudWatch también ofrece un generador de consultas que usa inteligencia artificial para traducir la petición realizada en lenguaje natural a una query apta. Una búsqueda que antes tomaría horas revisando archivos de texto, AWS la resuelve en apenas dos segundos.

Este método cambia por completo la forma de buscar errores. En lugar de revisar archivos al azar, se sigue un procedimiento claro de 4 pasos: obtener el `requestId` desde el navegador o la petición, abrir el Log Group (la carpeta de registros) de tu servicio en AWS, filtrar en Insights por ese ID y revisar el mensaje exacto con el stack trace en el JSON donde ocurrió la falla.

Pasar de hacer debug en la máquina local a trabajar en la nube exige entender que la aplicación ya no corre sola en nuestra computadora. Configurar logs estructurados, dejar que Docker se ocupe de transmitirlos y usar las herramientas de búsqueda de AWS permite encontrar fallas rápido, mantener los datos protegidos y preparar el código para funcionar de manera estable en producción.

## El flujo de diagnóstico recomendado para el developer

Para pasar de la depuración local a un análisis profesional en la nube, el flujo de trabajo ante una falla se estructura en 4 pasos:

1. **Identificación de la petición:** un usuario reporta que no puede pagar. Desde el cliente (o herramientas como las DevTools del navegador), extraemos el endpoint invocado, la hora aproximada y, lo más importante, el `RequestId` que nuestro backend devolvió en los headers del error HTTP.
2. **Ubicación del servicio en AWS:** entramos a la consola de AWS y navegamos al Log Group correspondiente al microservicio encargado de los pagos.
3. **Ejecución del filtro en Insights:** copiamos el `RequestId` obtenido en el paso 1 y corremos una consulta rápida: `filter requestId = "req-1234-abcd"`.
4. **Aislamiento de la causa raíz:** automáticamente, veremos la historia completa de esa petición específica. Veremos el `info` de cuando entró, quizás un `warn` de validación, y finalmente el objeto JSON del error. Al expandirlo, tendremos el stack trace completo, los parámetros de entrada sanitizados y la línea exacta de código que detonó la falla.

## Conclusión

Pasar de buscar errores con `console.log` en un entorno local a monitorear una aplicación en la nube exige ajustar la forma en que trabajamos: implica asumir que el código ya no corre de manera individual en nuestra pantalla, sino dentro de servidores o contenedores compartidos.

Configurar logs estructurados con Winston en NestJS, enviar los registros por la salida estándar a través de Docker y aprender a filtrar eventos en AWS CloudWatch son capacidades clave para cualquier desarrollador Backend o Full Stack que busque trabajar en proyectos reales.

Estas decisiones no solo disminuyen el tiempo necesario para resolver fallas de varias horas a un par de minutos, sino que aseguran que el sistema mantenga la visibilidad adecuada, proteja la información sensible y funcione de manera estable ante un volumen alto de usuarios.

## Recursos y lecturas recomendadas

Si querés profundizar en los conceptos y principios arquitectónicos abordados en esta guía, te sugiero revisar la siguiente documentación oficial:

- **12-Factor App (Logs):** [The Twelve-Factor App - III. Logs](https://12factor.net/es/logs). La guía fundamental sobre por qué las aplicaciones deben tratar los logs como flujos de eventos.
- **Módulo nest-winston:** [gremo/nest-winston](https://github.com/gremo/nest-winston). Repositorio oficial de `nest-winston` para reemplazar el logger nativo e integrar formatos JSON estructurados en NestJS.
- **Node.js AsyncLocalStorage:** [Node.js Docs - AsyncLocalStorage](https://nodejs.org/api/async_context.html#class-asynclocalstorage). Explicación técnica sobre cómo mantener el contexto del Request ID a lo largo del ciclo de vida asíncrono.
- **AWS CloudWatch Logs Insights:** [AWS Documentation - Analyzing log data with CloudWatch Logs Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html). Guía oficial y sintaxis de consultas para filtrar registros en la nube.
