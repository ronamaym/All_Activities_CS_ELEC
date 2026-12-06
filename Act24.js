// Requirement 1: Object literal 1
const obj1 = { a: 1 };
// Requirement 1: Object literal 2
const obj2 = { b: 2 };
// Requirement 1: Object literal 3
const obj3 = { c: 3 };

// Requirement 2: Spread operator on objects
const merged = { ...obj1, ...obj2, ...obj3 };

// Requirement 3: Destructured object 1
const { a } = obj1;
// Requirement 3: Destructured object 2
const { b, c } = merged;

console.log(a, b, c);