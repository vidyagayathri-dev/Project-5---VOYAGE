let decisionTree = null;
fetch("model.json").then(r => {
  if (!r.ok) throw new Error("model.json is missing. Run export_model.py first.");
  return r.json();
}).then(data => { decisionTree = data; })
  .catch(err => { console.error(err); showError(err.message); });

function showError(message) {
  const box = document.querySelector('#error');
  if (box) { box.textContent = message; box.classList.remove('hidden'); }
}
function predictTree(values) {
  let index = 0;
  while (true) {
    const node = decisionTree.nodes[index];
    if (node.left === -1 || node.right === -1) return node.probability;
    index = values[node.feature] <= node.threshold ? node.left : node.right;
  }
}
const age = document.querySelector('#age');
const fare = document.querySelector('#fare');
age.addEventListener('input', () => document.querySelector('#ageout').textContent = age.value + ' years');
fare.addEventListener('input', () => document.querySelector('#fareout').textContent = '£' + Number(fare.value).toFixed(2));
document.querySelector('#form').addEventListener('submit', e => {
  e.preventDefault();
  if (!decisionTree) { showError('The prediction model is still loading. Please try again.'); return; }
  const values = [
    Number(document.querySelector('[name=pclass]:checked').value),
    Number(document.querySelector('[name=sex]:checked').value),
    Number(age.value), Number(fare.value)
  ];
  const probability = predictTree(values);
  // Match Scikit-learn's binary class prediction: class 1 when its probability is greater than 0.5.
  const survived = probability > 0.5;
  const pct = Math.round(probability * 100);
  document.querySelector('#empty').classList.add('hidden');
  document.querySelector('#output').classList.remove('hidden');
  const symbol = document.querySelector('#symbol');
  symbol.textContent = survived ? '✓' : '×';
  symbol.className = 'symbol ' + (survived ? 'yes' : 'no');
  document.querySelector('#label').textContent = survived ? 'Likely survived' : 'Likely did not survive';
  document.querySelector('#pct').textContent = pct + '%';
  document.querySelector('#bar').style.width = pct + '%';
  document.querySelector('#desc').textContent = survived
    ? 'Based on these passenger details, the model predicts survival.'
    : 'Based on these passenger details, the model predicts that the passenger did not survive.';
  document.querySelector('#error').classList.add('hidden');
});
document.querySelector('#reset').addEventListener('click', () => {
  document.querySelector('#output').classList.add('hidden');
  document.querySelector('#empty').classList.remove('hidden');
  document.querySelector('#bar').style.width = '0';
});
