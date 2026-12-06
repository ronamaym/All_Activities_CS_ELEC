// Requirement 1: Class 1
class Item {
  constructor(name) {
    this.name = name;
  }
}

// Requirement 1: Class 2 & Requirement 2: Inheritance
class Book extends Item {
  constructor(name, pages) {
    super(name);
    this.pages = pages;
  }
}

// Requirement 3: Array
const library = [
  new Book("JS Guide", 300),
  new Book("React Essentials", 250)
];

// Requirement 4: Loop
for (let i = 0; i < library.length; i++) {
  console.log(library[i].name, library[i].pages);
}