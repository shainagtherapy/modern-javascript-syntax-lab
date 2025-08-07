// Lab structure
const flavors = ['vanilla', 'chocolate', 'strawberry'];

const iceCreamFlavors = flavors.map((flavor) => {
    return `${flavor} ice cream`;
});

console.log(iceCreamFlavors);

// ! Exercise 1:
const nums = [13, 87, 2, 89, 12, 4, 90, 63];

const doubledNums = nums.map((num) => {
    return (num * 2);
})

console.log(doubledNums)






const petsArray = ['Rover', 'Snuffles', 'Toto', 'Spot'];

const [firstPet, secondPet] = petsArray;

console.log(firstPet, secondPet);


// ! Exercise 2:
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

const [firstIngredient, secondIngredient] = pizzaToppings;

console.log(firstIngredient, secondIngredient);






const person = {
    name: 'Alex',
    role: 'Software Engineer',
};

const { name, role } = person;
console.log(name);
console.log(role);
console.log(name, role);

// ! Exercise 3:
const car = {
    make:'Audi',
    model:'Q5',
};

const { make, model } = car;
console.log(make, model)






const originalArray = [1, 2, 3];
const duplicateArray = [...originalArray];
console.log(duplicateArray)

duplicateArray.push(4);
console.log(duplicateArray);

// ! Exercise 4:
const morePizzaToppings = ['Cheese', 'Sauce'];
const uncontroversialPizzaToppings = [...morePizzaToppings];
console.log(uncontroversialPizzaToppings)






const originalObject = {
    foo: 'Hello',
    bar: 100,
};

const clonedObject = { ...originalObject };
console.log('Clone:', clonedObject);
clonedObject.foo = 'Goodbye';
console.log(originalObject);

// ! Exercise 5:
const anotherCar = {
    make: 'Toyota',
    model: 'RAV4',
};

const myCar = {...anotherCar};

myCar.make = 'Honda';
myCar.model = 'CRV';

console.log(anotherCar, myCar)






// const fruitInventory = {
//     apples: 2,
//     oranges: 4,
// }
// const selectedFruit = 'apples';
// const selectedFruitCount = fruitInventory[selectedFruit];

//console.log('fruit count:', selectedFruitCount)

const fruitType = 'bananas';
const fruitInventory = {
    [fruitType]: 5,
};
console.log(fruitInventory)

// ! Exercise 6:
const propertyName = 'username';
const userProfile = {
    [propertyName]: 'shainag',
};
console.log(userProfile);



// ! Exercise 8:
function buildSentence(noun = "cat", adjective = "orange") {
    console.log(`The ${noun} is ${adjective}.`)
};

buildSentence();
console.log(buildSentence("horse", "tall"))





const age = 22;
let access = age > 21 ? 'Yes' : 'No';
console.log(access)

// ! Exercise 9:
const pizza = 'boo';

let response = pizza === 'tasty' ? 'Yum' : 'Yuck';
console.log(response)





// const result = false && 'foo';
// console.log(result);

// const results = 'hello' && '';
// console.log(results);

// const bothTruthy = 'foo' && 'bar';
// console.log(bothTruthy);

// const first = '' || 'foo';
// console.log(first);

// const trueorfalse = 2 || 0;
// console.log(trueorfalse);

// const none = '' || 0;
// console.log(none);
const result1 = 'bar' && 'foo';
const result2 = false || 243;
const result3 = 42 && false;
const result4 = 22 || 3000;
console.log('result1:', result1);
console.log('result2:', result2);
console.log('result3:', result3);
console.log('result4:', result4);

//! Exercise 10.1:

const localLangConfig = 'fr';

const lang = localLangConfig || 'en';

console.log(lang)

// 10.2:

const savedUserTheme = 'dark';

const theme = savedUserTheme || 'light';

console.log(theme)






// ! Exercise 11:
const adventurer = {
    name: 'Alice',
};

let cat = adventurer.cat?.age;

console.log(cat)