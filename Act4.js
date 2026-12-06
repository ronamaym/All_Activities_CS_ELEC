// Requirement 3: Arrow function 1 & Requirement 2: Spread operator on objects
const mergeObj = (obj1, obj2) => ({ ...obj1, ...obj2 });
// Requirement 3: Arrow function 2
const printObj = (obj) => console.log(obj);

// Requirement 1: Object literal 1
const baseInfo = { name: "Goy", role: "Jungler" };
// Requirement 1: Object literal 2
const extraInfo = { location: "Calbayog", status: "Active" };

const fullUser = mergeObj(baseInfo, extraInfo);
printObj(fullUser);