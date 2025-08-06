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