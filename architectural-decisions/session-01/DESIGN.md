# Sesión 01 — Architectural Thinking: From Developer to Tech Lead
Duración 180 min; sesión 2 del diploma. Diseño propuesto, basado en unidad 1 del brief DMC v.2026A.1. 
## Resultados
Distinguir decisiones de diseño y arquitectura; traducir necesidades a atributos medibles; comparar Modular Monolith, Microservices y Event-Driven; diagnosticar sin asumir causa; justificar decisión provisional.
## Guion de 40 diapositivas
| Slide | Tema | Enfoque |
|---|---|---|
| 1 | Portada | Architectural Thinking |
| 2 | Pregunta de apertura | ¿Migrarías un monolito lento? |
| 3 | Caso Commerce360 | p95 8 s, objetivo 1 s, datos simulados |
| 4 | Developer vs Tech Lead | Implementar vs decidir |
| 5 | Resultados de aprendizaje | Evidencia esperada |
| 6 | Qué es arquitectura | Decisiones significativas y restricciones |
| 7 | Diseño vs arquitectura | Impacto y reversibilidad |
| 8 | Costo del cambio | Acoplamiento y evolución |
| 9 | Arquitectura como hipótesis | Validación empírica |
| 10 | Trade-offs | No existe solución universal |
| 11 | Architecture drivers | Negocio, calidad, restricciones |
| 12 | Atributos de calidad | Rendimiento, seguridad, disponibilidad, mantenibilidad |
| 13 | Escenarios de calidad | Estímulo, entorno, respuesta, medida |
| 14 | Latencia y throughput | p50/p95/p99, concurrencia |
| 15 | Diagnóstico | Trazas, SQL, saturación y dependencias |
| 16 | Monolito tradicional | Despliegue único, acoplamiento variable |
| 17 | Modular Monolith | Límites explícitos |
| 18 | Diagrama modular | Pedidos, pagos, catálogo |
| 19 | Límites de dominio | Cohesión y contratos |
| 20 | Ventajas y riesgos | Operación simple, despliegue conjunto |
| 21 | Evolución incremental | Optimizar antes de distribuir |
| 22 | Decisión contextual | Cuándo mantener modular monolith |
| 23 | Microservices | Autonomía de despliegue |
| 24 | Diagrama distribuido | Gateway y servicios |
| 25 | Propiedad de datos | Contratos y autonomía |
| 26 | Fallos parciales | Timeouts y reintentos acotados |
| 27 | Consistencia | Transacciones distribuidas y compensación |
| 28 | Costos | Operación, red, observabilidad |
| 29 | Cuándo elegir | Equipos, dominios y escalamiento independiente |
| 30 | Event-driven | Productores, broker y consumidores |
| 31 | Diagrama de eventos | OrderCreated |
| 32 | Eventos vs comandos | Hechos vs intención |
| 33 | Entrega e idempotencia | Duplicados y orden |
| 34 | Consistencia eventual | Latencia y trazabilidad |
| 35 | Comparación | Dimensiones combinables |
| 36 | Caso AS-IS | Monolito y BD OLTP + reporting |
| 37 | Taller | Hipótesis, evidencia y alternativas |
| 38 | Matriz inicial | Criterios y trade-offs |
| 39 | Defensa breve | Qué evidencia cambiaría la decisión |
| 40 | Cierre | Preparar siguiente sesión |
## Timing
0–15 slides 1–5; 15–40 slides 6–10; 40–60 slides 11–15; 60–90 slides 16–22; 90–100 descanso; 100–125 slides 23–29; 125–145 slides 30–35; 145–175 slides 36–39; 175–180 slide 40.
## Taller
Squads: 5 min lectura, 10 min hipótesis y métricas, 10 min comparar optimización/modularización/extracción selectiva, 5 min compartir. Entrega: AS-IS, tres hipótesis, evidencia faltante, dos alternativas, decisión provisional y criterio de validación. Rúbrica /20: diagnóstico 6, evidencia 6, alternativas 6, claridad 2.
## Notas docentes
No afirmar que el monolito causa lentitud. No confundir arquitectura interna con estilo de despliegue o comunicación. El caso y métricas son ficticios. El guion no es aún un PPTX. La proporción 60/40 teoría-aplicación es una intención pedagógica aproximada, no medición exacta de minutos. No se reproduce el brief interno.