// Requirement 1: Class 1
class Person {
  // Requirement 3: Constructor 1
  constructor(name) {
    this.name = name;
  }
}

// Requirement 1: Class 2 & Requirement 2: Inheritance
class Employee extends Person {
  // Requirement 3: Constructor 2
  constructor(name, empId) {
    super(name);
    this.empId = empId;
  }
}

// Requirement 1: Class 3 & Requirement 2: Inheritance
class Manager extends Employee {
  // Requirement 3: Constructor 3
  constructor(name, empId, department) {
    super(name, empId);
    this.department = department;
  }
}

// Requirement 4: Object instance 1
const emp = new Employee("Goy", "E101");
// Requirement 4: Object instance 2
const mgr = new Manager("Bob", "M201", "Engineering");

console.log(emp, mgr);