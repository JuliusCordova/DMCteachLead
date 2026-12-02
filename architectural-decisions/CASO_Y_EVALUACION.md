# Commerce360 — caso y evaluación
Caso ficticio: retail digital, 250 000 usuarios registrados, 5000 concurrentes, p95 actual 8 s y objetivo 1 s, disponibilidad 98,5% y objetivo 99,9%. Serie p95 julio–noviembre: 1,2; 1,8; 3,1; 5,4; 8 s. Arquitectura AS-IS: web/móvil → monolito (usuarios, catálogo, pedidos, inventario, pagos, reportes) → BD central OLTP + reporting. Causa raíz desconocida.
## Taller
Solicitar trazas, SQL, locks, CPU, memoria, pool, tráfico y tiempos externos. Comparar optimización, modularización, extracción selectiva y eventos. Definir criterios medibles y validar con pruebas de carga equivalentes.
## Matriz propuesta
Escala 1–5, 5 favorable. Rendimiento 30%, mantenibilidad 20%, confiabilidad 20%, costo 15%, tiempo de entrega 15%. Puntaje ponderado; justificar cada nota, restricciones excluyentes y sensibilidad.
## Plantilla Technical Decision Document
1. Resumen ejecutivo
2. Contexto y problema
3. AS-IS
4. Diagnóstico y evidencia
5. Atributos de calidad
6. Alternativas
7. Matriz y trade-offs
8. ADR
9. TO-BE
10. TCO, ROI y build vs buy
11. Riesgos y deuda técnica
12. Implementación, pruebas, aceptación y rollback
## Plantilla ADR
ID, título, fecha, estado, contexto, restricciones, alternativas descartadas, decisión, consecuencias, evidencia, responsable y condición de revisión.
## Rúbrica final propuesta
| Criterio | Puntos | Evidencia completa |
|---|---:|---|
| Diagnóstico | 3 | Separa síntomas, hipótesis y evidencia |
| Atributos de calidad | 3 | Objetivos medibles |
| Alternativas | 4 | Comparación y descartes justificados |
| ADR y decisión | 4 | Trazabilidad y TO-BE coherente |
| Economía | 2 | Supuestos, costos, ROI y build vs buy |
| Riesgos y deuda | 2 | Mitigaciones y responsables |
| Defensa | 2 | Argumentación y respuestas |
| Total | 20 | |
Por criterio: 100% completo, 75% omisiones menores, 50% parcial, 25% incipiente, 0% ausente. Nota módulo: promedio de tres talleres × 40% + final × 60%. Si no hay formativas, final 100%. Confirmar redondeo con DMC.
Todos los indicadores del caso son simulados; no representan mediciones reales. La rúbrica es propuesta docente.