// Architecture Decision Simulator — DMC Tech Lead, session 01.
// CommonJS, no dependencies. Scores are illustrative, not empirical.
const criteria = ['Rendimiento','Mantenibilidad','Confiabilidad','Costo operativo','Velocidad de entrega'];
const defaults = {
  weights: [30,20,20,15,15],
  alternatives: [
    {name:'Monolito modular', ratings:[3,4,4,5,4]},
    {name:'Microservicios', ratings:[5,4,3,2,3]},
    {name:'Monolito modular + eventos', ratings:[4,3,3,3,3]}
  ]
};
function evaluate(weights, alternatives) {
  if (!Array.isArray(weights) || weights.length !== criteria.length ||
      !weights.every(w => Number.isFinite(w) && w >= 0))
    throw new RangeError('Se requieren cinco pesos finitos no negativos');
  const total = weights.reduce((a,b)=>a+b,0);
  if (!Number.isFinite(total) || total === 0) throw new RangeError('La suma de pesos debe ser positiva y finita');
  if (!Array.isArray(alternatives) || !alternatives.length) throw new TypeError('Se requieren alternativas');
  return alternatives.map(a => {
    if (!a || typeof a.name !== 'string' || !a.name.trim() ||
        !Array.isArray(a.ratings) || a.ratings.length !== criteria.length ||
        !a.ratings.every(v=>Number.isInteger(v)&&v>=1&&v<=5))
      throw new RangeError('Cada alternativa requiere nombre y cinco notas enteras de 1 a 5');
    const score = a.ratings.reduce((s,v,i)=>s+v*(weights[i]/total),0);
    return {name:a.name,score};
  }).sort((a,b)=>b.score-a.score);
}
module.exports = {criteria, defaults, evaluate};
if (require.main === module) console.table(evaluate(defaults.weights,defaults.alternatives));
