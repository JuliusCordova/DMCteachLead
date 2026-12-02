# Architecture Decision Simulator
Motor JavaScript CommonJS sin dependencias. Node.js 18+.
Desde esta carpeta:
```bash
node decision.js
node --test decision.test.js
```
Uso programático:
```js
const {evaluate, defaults} = require('./decision');
console.table(evaluate(defaults.weights, defaults.alternatives));
```
Pesos iniciales: rendimiento 30, mantenibilidad 20, confiabilidad 20, costo operativo 15, velocidad de entrega 15. Notas enteras 1–5 (5 favorable). Puntaje = suma de peso por nota / suma de pesos. Ranking esperado: monolito modular 3.85, microservicios 3.65, monolito modular + eventos 3.30. Con peso exclusivo en rendimiento, microservicios obtiene 5.
Los pesos se normalizan; se rechazan pesos negativos, no finitos, suma cero y notas fuera de escala. Los empates no implican preferencia técnica.
Antes de puntuar, excluir alternativas que incumplan restricciones obligatorias. Justificar notas con evidencia; analizar sensibilidad. Los datos son simulados, no mediciones reales. El motor no valida restricciones de negocio ni sustituye el juicio del arquitecto.
Estado: motor y pruebas unitarias publicados; ejecución de pruebas aún no verificada; interfaz gráfica pendiente.
