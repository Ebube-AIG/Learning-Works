/**
document.querySelector(".js-button").classList.contains("js-button");
//console.log(document.querySelector(".js-button").classList.contains("js-button"));

function clicked(button) {
  document.querySelectorAll(".toggle").forEach((btn) => {
    btn.classList.remove("is-toggled");
  });
  button.classList.add("is-toggled");
}

function keyHandleOfCost(heldKey) {
  if (heldKey.key === 'Enter') {
    calculateTotal();
  }
}

function calculateTotal () {
  const orderCost = Number(document.querySelector('.order-cost').value);
  let totalCost = orderCost;
  if (orderCost < 0) {
        document.querySelector(".js-cost-input").classList.add("error")
    document.querySelector("#js-total").classList.add("error-message");
    document.querySelector("#js-total").innerText = "Error: Cost cannot be less than $0.";
  }  else if (orderCost < 40 && orderCost > 0) {
    totalCost = ((orderCost*100) + 1000)/100;
    document.querySelector('#js-total').innerText = `Total cost: $${totalCost}`;
  } else {
    totalCost = orderCost;
    document.querySelector('#js-total').innerText = `Total cost: $${totalCost}`;
  }  
}
**/

let todolist1 = [];
function addToDo1() {
  const listItem1 = document.querySelector('.js-to-do');
  const listEle= listItem1.value;
  todolist1.push(listEle);
  listItem1.value = '';
  console.log(todolist1);
}

const todoList2 = [{
  name : 'wash',
  date : '2026-10-10'}
  , {
    name : 'car',
    date : '2026-10-10'
  }];

renderToDoList()

function renderToDoList() {
  let todolist2HTML = '';

  for (let i = 0; i < todoList2.length; i++) {
    const todoObj2 = todoList2[i];
    //const name = todoObj2.name;
    const {name, date} = todoObj2;
    //const date = todoObj2.date;
    const html2 = `
      <div>${name}</div> 
      <div>${date}</div>
      <div>
        <button onclick="
        todoList2.splice(${i}, 1);
        renderToDoList();
        " class="delete-todo">Delete</button>
      </div>
    `;
    todolist2HTML += html2;
  }  
  console.log(todolist2HTML);

  document.querySelector('.js-to-do-list-2').innerHTML = todolist2HTML;
}

function addToDo2() {
  const listItem2 = document.querySelector('.js-to-do-2');
  const listEle2 = listItem2.value;
  const dateElement = document.querySelector('.js-date-todo');
  const date = dateElement.value;
  todoList2.push({
    name : listEle2,
    //date : date
    date
  });
  listItem2.value = '';
  console.log(todoList2);
  renderToDoList();
}

const nums = [10, 20, 30, 40, 50, 60];
getLastValue(nums);
arraySwap(nums);

function getLastValue(name) {
  const lastIndes = name.length-1;
  const lastValue = name[lastIndes];
  console.log(lastValue);
}

getLastValue(nums)
const cars = [ 'hilux', 'benz', 'toyota', 'ivm']
getLastValue(cars)

function arraySwap(name) {
  const firstValue = name[0];
  const lastValue = name[name.length - 1];
  name[0] = lastValue;
  name[name.length - 1] = firstValue;
  console.log(name);
}


for (let x = 0; x <= 10; x += 2) {
  console.log(x);
}
for (let x = 5; x >= 0; x -= 1) {
  console.log(x);
}

let x = 0;
while (x < 10) {
  
  console.log(x);
  x += 2;
}

let y = 5;
while (y >= 0) {
  console.log(y);
  y -= 1;
}

const arrayname = [1, 10, 3, 7, 5];
for (let pv = 0; pv < arrayname.length; pv += 1) {
  arrayname[pv] = arrayname[pv] + 1;
  console.log(arrayname[pv]);
}

function addOne(arrayNam) {  
  let repArray = [];
  for (let pv = 0; pv < arrayNam.length; pv += 1) {
  repArray.push(arrayNam[pv] + 1);
  }
  console.log(repArray);
}


const pweas = [7,5,2,9,1,4,3,6];
addOne(pweas);


function addNum(arrayName, num) {  
  let repArray2 = [];
  for (let pv = 0; pv < arrayName.length; pv += 1) {
  repArray2.push(arrayName[pv] + num);
  }
  console.log(repArray2);
}

addNum(pweas, 2)

function addArrays(array1, array2) {
  let arraySum = []
  if (array1.length !== array2.length ) {
    console.log('The array lenghts are not the same. Cannot add arrays!')
  } else {
      for (let pv = 0; pv < array1.length; pv += 1) {
        arraySum.push(array1[pv] + array2[pv])
      }
  }
  console.log(arraySum)
}

const first = [2,4,6];
const second = [-1,3,3];
addArrays(first, second)
countPositive(second)

function countPositive(nums) {
  let counter = 0;
  for (let pv = 0; pv < nums.length; pv += 1) {
    if (
      nums[pv] >= 0 
    ) {
      counter += 1;
    }
  }
  console.log(counter);
}

function minMax(numss) {
  let min = numss[0];
  let max = numss[0];
  if (numss.length === 0){
    console.log(`min:null,max:null`)
  } else if (numss.length ===1 ) {
    console.log(`min:${numss}max:${numss}`)
  } else {
    for ( let pv = 0; pv < numss.length; pv += 1) {
      let nos = numss[pv];
      if (nos < min ) {
        min = numss[pv];
      } else if (nos > max) {
        max = numss[pv];
      }
    }
    console.log(`min:${min}, max:${max}`);
  }
}

const test = [500,3,8,6,99,22,7,100];
minMax(test)

function countWords(words) {
  const result = [];
  for (let i =  0; i < words.length; i++ ) {
    const word = words[i];
    if (result[word]){
      result[word]++;
    } else {
      result[word] = 1;
    }
  }
  console.log(result)
}

const hmmm = ['apple','apple','pineapple'];
countWords(hmmm)

const array1 = [1,2,3,4,5];
let array2 = array1;
console.log(array1);
console.log(array2);
array2 =array1.slice();
console.log(array1);
console.log(array2);
array2.push(6);
console.log(array1);
console.log(array2);

const [fiurst, secuond, third] = [1,2,3,];

for (let i = 1; i < 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
  if (i === 5) {
    break;
  }
}
console.log('br')
let i = 1;
while (i <= 10) {
  if (i % 3 === 0) {
    i++;
    continue
  }
  console.log(i);
  i++;
}
function doubleArray(arr) {
  const sumdouble = [];

  for(let i = 0; i < arr.length; i++) {
    const sum2 = arr[i];
    if (sum2 === 0) {
      //break; (This line of code does the same thing as the line below it.)
      return sumdouble;
    }
    sumdouble.push(sum2 * 2)
  }
  return sumdouble
}
console.log(doubleArray([5, 8, 0, 6, 7]));
console.log(doubleArray([8, 5, 66, 19]));

const wordingss = ['hello','what','mark','search','okay','goodbye','search','mark'];
let wordindex = -1;

function findWordIndex(array, word) {
  for (let i = 0; i < array.length; i++) {
    const specword = array[i];
    if (specword === word) {
      wordindex = i;
      break;
    }
  }
  console.log(wordindex);
}
findWordIndex(wordingss, 'mark');

/**
const eggrray = ['egg','apple','egg','ham','egg'];
const outcome = [];
function removeEgg() {
  for (let i = 0; i < eggrray.length; i++) {
    const specword = eggrray[i];
    if (specword !== 'egg') {
      outcome.push(specword);
      continue;
    }
  }
  console.log(outcome);
}
removeEgg()
*/

/**
const eggrray = ['egg','apple','egg','ham','egg'];
const outcome = [];
let foodcount = 0;
function removeEgg(foods) {
  for (let i = 0; i < foods.length; i++) {
    const specword = foods[i];
    if (specword === 'egg') {
      foodcount++;
      if (foodcount > 2) {
        outcome.push(specword)
      }
      continue;
    } else if (specword !== 'egg') {
      outcome.push(specword);
    }
  }
  console.log(outcome);
};
removeEgg(eggrray);
*/

const eggrray = ['egg','apple','egg','ham','egg'];
const outcome = [];
let foodcount = 0;
function removeEgg(foods) {
  const reversedFoods = foods.reverse();
  for (let i = 0; i < reversedFoods.length; i++) {
    const specword = reversedFoods[i];
    if (specword === 'egg') {
      foodcount++;
      if (foodcount > 2) {
        outcome.push(specword)
      }
      continue;
    } else if (specword !== 'egg') {
      outcome.push(specword);
    }
  }
  outcome.reverse();
  console.log(outcome);
};
removeEgg(eggrray);