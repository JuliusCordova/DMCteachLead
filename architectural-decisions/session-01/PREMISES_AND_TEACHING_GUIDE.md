# Premisas y recomendaciones docentes — sesión 01
Complementa DESIGN.md, SYLLABUS.md, SESIONES.md y CASO_Y_EVALUACION.md. Propuesta docente, no transcripción del brief DMC.
## Identidad y alcance
Architectural Thinking: From Developer to Tech Lead. Nivel avanzado, desarrolladores mid-level y senior. 180 minutos incluyendo 10 de descanso; 40 diapositivas previstas. Intención pedagógica aproximada 60% fundamentos y ejemplos, 40% discusión y aplicación (no distribución cronometrada exacta). Aprender a pensar, diagnosticar, decidir y defender, no memorizar estilos. La IA, DDD y cloud son complementos, no sustituyen el temario.
## Premisas
- Una decisión arquitectónica se distingue por impacto, restricciones y costo de cambio; no por la tecnología elegida.
- Traducir necesidades del negocio a atributos de calidad medibles.
- Separar hechos, hipótesis, causa raíz y evidencia faltante.
- No asumir que el monolito causa la degradación ni que microservicios la solucionan.
- Comparar alternativas y consecuencias, incluyendo mantener y optimizar lo existente.
- Los estilos de despliegue, organización interna, comunicación y ejecución son dimensiones combinables.
- Documentar decisiones reversibles, riesgos, condiciones de revisión y validación.
## Framework transversal
```mermaid
flowchart TD
 A[Business Context] --> B[Architecture Drivers]
 B --> C[Technical Diagnosis]
 C --> D[Architecture Options]
 D --> E[Architecture Decision]
 E --> F[Validation and Evolution]
 F -. revisión .-> A
```
Contexto: necesidad de negocio. Drivers: calidad, restricciones y objetivos. Diagnóstico: evidencia y causa raíz. Opciones: alternativas y trade-offs. Decisión: justificación técnica. Validación: medición, revisión y mejora.
## Matriz comparativa orientativa
| Criterio | Modular Monolith | Microservices | Event-Driven |
|---|---|---|---|
| Complejidad operativa | Baja-media | Alta | Media-alta |
| Despliegue independiente | Limitado | Alto | Depende del diseño |
| Consistencia | Más sencilla | Más compleja | Frecuentemente eventual |
| Escalamiento selectivo | Limitado | Alto | Alto en consumidores |
| Trazabilidad | Más sencilla | Compleja | Compleja |
| Costo inicial | Generalmente bajo | Generalmente alto | Variable |
| Autonomía de equipos | Media | Alta | Depende de límites |
| Comunicación | Interna | Red o eventos | Eventos |
Estas tendencias no son garantías; dependen del contexto. EDA puede coexistir con las otras dos opciones.
## Caso y simulador
Commerce360: retail ficticio, 250 mil registrados, 5000 concurrentes, p95 8 s objetivo 1 s, disponibilidad 98,5% objetivo 99,9%. AS-IS: web/móvil, monolito con usuarios, catálogo, pedidos, inventario, pagos y reportes, BD central OLTP + reporting. Pregunta: ¿migrar o mejorar lo existente?
Criterios y pesos iniciales: rendimiento 30, mantenibilidad 20, confiabilidad 20, costo operativo 15, velocidad de entrega 15.
| Alternativa | Rend. | Mant. | Conf. | Costo | Entrega |
|---|---:|---:|---:|---:|---:|
| Monolito modular | 3 | 4 | 4 | 5 | 4 |
| Microservicios | 5 | 4 | 3 | 2 | 3 |
| Monolito modular + eventos | 4 | 3 | 3 | 3 | 3 |
Escala 1–5, mayor es favorable. Puntaje = suma(peso × valoración)/suma(pesos). Cambiar pesos y notas, observar sensibilidad; si suma cero, no hay resultado válido. Evaluar restricciones excluyentes antes de puntuar. Valores ficticios para discusión, no resultados empíricos. Los alumnos deben justificar cada nota. 
## Taller
30 min: lectura 5, hipótesis y métricas 10, alternativas 10, puesta en común 5. Entrega: AS-IS, tres hipótesis, evidencia faltante, dos alternativas, decisión provisional y criterio de validación. Rúbrica: diagnóstico 6, evidencia 6, alternativas 6, claridad 2. Cierre 5 min.
## Bibliografía complementaria
- Mark Richards y Neal Ford: Fundamentals of Software Architecture.
- Neal Ford, Mark Richards y otros: Software Architecture: The Hard Parts.
- Sam Newman: Building Microservices.
- Martin Kleppmann: Designing Data-Intensive Applications.
## Materiales pendientes
Presentación PPTX de 40 slides con diagramas y ejemplos; notas del expositor; guía y ficha de taller; simulador ejecutable; materiales del alumno. DESIGN.md ya contiene storyboard y tiempos. TDD y ADR se introducen progresivamente y se desarrollan en sesión 3; defensa en sesión 4.
## Control de alcance
Las cuatro sesiones de tres horas, temas oficiales y entregable TDD provienen del brief. Caso, métricas, framework, distribución, bibliografía, matriz, simulador y rúbricas son propuestas docentes. No publicar el PDF interno. Fechas específicas y cantidad de squads pendientes de confirmar.
