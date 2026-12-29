
// Calculator logic will go here
let calculation = '';
function updateCalculation(value) {
  calculation += `${value}`;
  console.log(calculation);
}

function saveResult(value) {
  let result = eval(value);
  localStorage.setItem('calculation result', JSON.stringify(result));
  console.log(result);   
  
}

function displayCal() {
  document.querySelector('.js-cal-display').innerText = `${calculation}`;
}

console.log(JSON.parse(localStorage.getItem('calculation result')));