// Requirement 3: Arrow function 1
const matchesCategory = (item, cat) => item.category === cat;
// Requirement 3: Arrow function 2
const getNames = (arr) => arr.map((i) => i.name);

// Requirement 2: Object literal 1
const item1 = { name: "Shirt", category: "Apparel" };
// Requirement 2: Object literal 2
const item2 = { name: "Pants", category: "Apparel" };

const items = [item1, item2, { name: "Phone", category: "Electronics" }];

// Requirement 1: Array using .filter()
const apparelOnly = items.filter((item) => matchesCategory(item, "Apparel"));
console.log(getNames(apparelOnly));