// Requirement 1: Class 1
class Shape {
  // Requirement 3: Polymorphism base method
  draw() { return "Drawing a shape."; }
}

// Requirement 1: Class 2 & Requirement 2: Inheritance
class Circle extends Shape {
  // Requirement 3: Polymorphism overridden method 1
  draw() { return "Drawing a circle."; }
}

// Requirement 1: Class 3 & Requirement 2: Inheritance
class Square extends Shape {
  // Requirement 3: Polymorphism overridden method 2
  draw() { return "Drawing a square."; }
}

// Requirement 4: Object instance 1
const s1 = new Shape();
// Requirement 4: Object instance 2
const s2 = new Circle();
// Requirement 4: Object instance 3
const s3 = new Square();

console.log(s1.draw());
console.log(s2.draw());
console.log(s3.draw());