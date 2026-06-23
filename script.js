let person = {
    name: "spidey",
    age: 25,
    hometown: "Tandag",
    isEmployed: true,
    greet: function () {
        console.log("Hello!");
    },
    spouse: {
        name: "mary jane",
        age: 24,
        hometown: "tandag"
    }
};

person.greet();
person.spouse();
 console.log(person.spouse.name)

console.log(person);

let list1 = [12, 34, 5, 6];
let list2 = ["spike", "tom", "jerry"];

console.log(list1);
console.log(list2);
console.log(list2[0]);

console.log(person.hometown);
console.log(person["hometown"]);

function addNumbers(x, y) {
    return x + y;
}

let addedNumbers = addNumbers(5, 10);
console.log(addedNumbers);

console.log(addNumbers(36, 42));

function bark() {
    console.log("woof woof");
    return "woof woof";
}

let dogBarking = bark;
console.log(dogBarking);