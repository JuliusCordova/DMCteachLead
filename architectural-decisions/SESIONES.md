# Desarrollo de sesiones
Cada clase dura 180 minutos. Caso transversal Commerce360, retail ficticio con p95 de 8 s frente a objetivo de 1 s, 5000 usuarios concurrentes y BD central compartida por OLTP y reporting. No asumir causa raíz.
## 1. Architectural Thinking y estilos
Objetivo: diagnosticar y comparar alternativas.
- 0–15: sondeo inicial: ¿migrarías un monolito lento?
- 15–40: rol Tech Lead, restricciones, decisiones reversibles y trade-offs.
- 40–60: atributos de calidad, latencia p95, disponibilidad, seguridad, mantenibilidad.
- 60–90: Modular Monolith, límites de dominio, cohesión y despliegue único.
- 90–100: descanso.
- 100–125: Microservices, propiedad de datos, despliegue independiente, fallos parciales.
- 125–145: Event-Driven, broker, idempotencia, consistencia eventual.
- 145–175: taller: dibujar AS-IS, formular tres hipótesis, solicitar trazas, métricas SQL y saturación; comparar optimización y migración.
- 175–180: cierre.
Evidencia: ficha de diagnóstico, hipótesis, métricas faltantes y decisión provisional. Formativa /20: diagnóstico 6, evidencia 6, alternativas 6, claridad 2.
## 2. Arquitecturas modernas y patrones
Objetivo: seleccionar estructuras y patrones sin sobreingeniería.
- 0–10: recapitulación.
- 10–40: Hexagonal, puertos y adaptadores; Clean Architecture, entidades, casos de uso y regla de dependencias.
- 40–60: Serverless, cold starts, límites y costos; Edge, conectividad y sincronización.
- 60–90: Singleton (estado global y testing), Factory Method (creación extensible), Strategy (descuentos).
- 90–100: descanso.
- 100–130: Observer (notificación local), Decorator (métricas), Adapter (proveedor de pagos), Command (solicitud de pedido).
- 130–165: taller: separar dominio de pedidos, diseñar puertos y elegir patrones con alternativas.
- 165–180: revisión cruzada.
Evidencia: TO-BE preliminar, tabla problema/patrón/alternativa/riesgo. Formativa /20: diseño 6, selección 6, trade-offs 6, claridad 2.
## 3. Decision Framework y economía
Objetivo: construir decisiones trazables y económicamente justificadas.
- 0–15: revisión de diseños.
- 15–40: ADR, contexto, estado, decisión, alternativas descartadas y consecuencias.
- 40–65: matriz ponderada, restricciones excluyentes y sensibilidad.
- 65–90: riesgos, deuda técnica, mitigaciones y responsables.
- 90–100: descanso.
- 100–130: TCO, ROI técnico, build vs buy. Ejemplo ficticio: inversión S/40 000, beneficio anual S/60 000, costo incremental anual S/12 000; ROI primer año 20%, payback simple 10 meses con flujo uniforme.
- 130–170: taller: matriz, ADR y TDD preliminar.
- 170–180: feedback.
Evidencia: TDD preliminar. Formativa /20: ADR 6, matriz 5, economía 5, riesgos 4.
## 4. Architecture Review Board
Objetivo: defender decisiones y establecer validación.
- 0–15: criterios y reglas de defensa.
- 15–40: pruebas de carga, criterios de éxito, rollback.
- 40–65: revisión por pares.
- 65–90: ajustes finales.
- 90–100: descanso.
- 100–165: sustentaciones, distribuir tiempo según cantidad de squads.
- 165–180: feedback y conexión con proyecto integrador.
Evidencia: TDD final y defensa. Preguntas: ¿qué evidencia cambiaría tu decisión?, ¿cómo verificarás p95?, ¿qué riesgo residual aceptas?, ¿cómo revertirías?
## Criterios transversales
Los estilos de despliegue, organización interna, comunicación y ejecución son dimensiones combinables. DDD, cloud e IA son complementos opcionales. No confundir hipótesis con resultados de pruebas. Distribución propuesta por el docente, no prescrita por DMC.