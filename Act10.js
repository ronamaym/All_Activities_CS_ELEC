// Requirement 2: Arrow function 1
const square = (x) => x * x;
// Requirement 2: Arrow function 2
const addTen = (x) => x + 10;

// Requirement 3: Const variable 1
const setA = [1, 2, 3];
// Requirement 3: Const variable 2
const setB = [4, 5, 6];

// Requirement 1: Array using .map() (Array 1)
const mappedA = setA.map((n) => square(n));
// Requirement 1: Array using .map() (Array 2)
const mappedB = setB.map((n) => addTen(n));

console.log(mappedA, mappedB);