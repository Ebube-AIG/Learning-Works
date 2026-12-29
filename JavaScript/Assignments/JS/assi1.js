console.log(document.querySelector('.js-9a').innerHTML)
    document.querySelector('.js-9b').innerHTML='9b done';
    function changeText() {
      document.querySelector('.js-name-display').innerText = `Your name is ${document.querySelector('.js-name').value}`;
    }
    function keyHandleOfName(pressedKey) {
      if (pressedKey.key === 'Enter') {
        changeText();
      }
    }
    /*
      let name = 'Augustus';
      console.log(`My name is ${name}`);
      let cost = (5*1) + (2*3) + (9*1);
      console.log(`Cost of food: $${cost}`);
      let tax = cost * 0.1;
      console.log(`Tax (10%): $${tax}`);
      let totalCost = cost + tax;
      console.log(`Total cost: $${totalCost}`);
      

      //if statement
      let hour = 17;
      if (hour >= 6 && hour < 12) {
        console.log(`Good morning, ${name}!`);
      } else if (hour >= 12 && hour < 18) {
        console.log(`Good afternoon, ${name}!`);
        console.log(`Good evening, ${name}!`);
      }

      let age = 99;
      const isHoliday = false;
      if ((age <= 6 || age >= 65) && !isHoliday) {
        console.log('Discount!');
      } else {
        console.log('No discount.');
      }


    //functions
    function greet(name){
      console.log(`Hello ${name}!`);
      if (!name) {
        console.log('Hi there!');
      }
    };

    greet('Augustus');
    greet('Rice');
    greet('John');

    function convertToFahrenheit(celsius) {
      return (celsius * 9/5) + 32;
    }

    console.log(convertToFahrenheit(0));
    console.log(convertToFahrenheit(100));

    function convertToCelsius(fahrenheit) {
      return (fahrenheit - 32) * 5/9;
    }

    console.log(convertToCelsius(32));
    console.log(convertToCelsius(212));

    function convertTemp(degrees, unit) {
      if (unit === 'C') {
        return convertToFahrenheit(degrees);
      } else if (unit === 'F') {
        return convertToCelsius(degrees);
      } else {
        return 'Invalid unit';
      }
    }

    console.log(convertTemp(0, 'C'));
    console.log(convertTemp(32, 'F'));
    console.log(convertTemp(100, 'K'));

    function convertingLength(length, from, to) {
      if ( from === 'km' && to === 'miles'){
        return length / (16/10) 
      }else if (from === 'miles' && to === 'km') {
          return Math.round(length * (16/10) * 100) / 100
      }else if ( from === 'ft' && to === 'miles') {
        return length / 5280
      }else if ( from === 'miles' && to === 'ft') {
        return length * 5280
      }else if ( from === 'ft' && to === 'km') {
        return Math.round(length * 0.0003048 * 100) / 100
      }else if ( from === 'km' && to === 'ft') {
        return Math.round(length * 3280.84 * 100) / 100
      } else {
        return `Invalid unit: ${from} or ${to}`;
      }
    }

    console.log(convertingLength(30, 'm', 'miles'));
    console.log(convertingLength(48, 'miles', 'km'));
    */

    const bascketball = {
      price: `${2095} cents`
    };

    console.log(bascketball.price);

    bascketball.price = 2100;
    console.log(bascketball.price);

    bascketball['delivery_time'] = '3 days';
    console.log(bascketball['delivery_time']);

    const item1 = {
      name: 'Basketball',
      price: 2095
    };
    const item2 = {
      name: 'Soccer Ball',
      price: 1995
    };

    function comparePrices(product1, product2) {
      if (product1.price > product2.price) {
        console.log(product2)
      } else {
        console.log(product1)
      }
    }

    comparePrices(item1, item2);

    const items1 = {
      name: 'Basketball',
      price: 2095
    };

    const items2 = {
      name: 'Basketball',
      price: 2095
    };

    function isSameProduct(product1, product2) {
      return product1.name === product2.name && product1.price === product2.price;
    }

    console.log(isSameProduct(items1, items2));