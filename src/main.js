import { calculateBMI } from '../utils/bmi.js';
import { calculateBMR } from '../utils/bmr.js';
import { calculateTDEE } from '../utils/tdee.js';
import { validatePositiveNumbers, getBMICategory } from '../utils/rules.js';

function renderError(container, message) {
  container.innerHTML = `<p class="error-text">${message}</p>`;
}

const bmiBtn = document.getElementById('bmi-btn');
const bmiResultEl = document.getElementById('bmi-result');

bmiBtn.addEventListener('click', () => {
  const height = parseFloat(document.getElementById('bmi-height').value);
  const weight = parseFloat(document.getElementById('bmi-weight').value);

  if (!validatePositiveNumbers([height, weight])) {
    renderError(bmiResultEl, 'Kérlek adj meg érvényes magasságot és testsúlyt!');
    return;
  }

  const bmi = calculateBMI(height, weight);
  const categoryInfo = getBMICategory(bmi);

  bmiResultEl.innerHTML = `
    <div class="bmi-box">
      <img src="${categoryInfo.image}" alt="${categoryInfo.label}" class="bmi-img">
      <p class="bmi-range" style="color: ${categoryInfo.color};">${categoryInfo.range} (BMI: ${bmi})</p>
      <p class="bmi-category" style="color: #0c7c56;">${categoryInfo.label}</p>
      <p class="bmi-desc">${categoryInfo.description}</p>
    </div>
  `;
});

const bmrBtn = document.getElementById('bmr-btn');
const bmrResultEl = document.getElementById('bmr-result');

bmrBtn.addEventListener('click', () => {
  const weight = parseFloat(document.getElementById('bmr-weight').value);
  const height = parseFloat(document.getElementById('bmr-height').value);
  const age = parseFloat(document.getElementById('bmr-age').value);
  const gender = document.querySelector('input[name="gender"]:checked').value;

  if (!validatePositiveNumbers([weight, height, age])) {
    renderError(bmrResultEl, 'Kérlek töltsd ki helyesen az összes mezőt!');
    return;
  }

  const bmr = calculateBMR(weight, height, age, gender);
  bmrResultEl.innerHTML = `<p class="result-value">BMR értéked: ${bmr} kcal</p>`;
  document.getElementById('tdee-bmr').value = bmr;
});

const tdeeBtn = document.getElementById('tdee-btn');
const tdeeResultEl = document.getElementById('tdee-result');

tdeeBtn.addEventListener('click', () => {
  const bmr = parseFloat(document.getElementById('tdee-bmr').value);
  const activity = parseFloat(document.getElementById('tdee-activity').value);

  if (!validatePositiveNumbers([bmr, activity])) {
    renderError(tdeeResultEl, 'Add meg a BMR értéket és válassz aktivitási szintet!');
    return;
  }

  const tdee = calculateTDEE(bmr, activity);
  tdeeResultEl.innerHTML = `<p class="result-value">TDEE értéked: ${tdee} kcal</p>`;
});