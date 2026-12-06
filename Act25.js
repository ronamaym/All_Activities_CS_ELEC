class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  start() {
    return `${this.brand} engine started.`;
  }
  stop() {
    return `${this.brand} engine stopped.`;
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }
  drive() {
    return `Driving ${this.brand} ${this.model}.`;
  }
  park() {
    return `Parking ${this.brand} ${this.model}.`;
  }
}

const myCar = new Car("Toyota", "Corolla");
console.log(myCar.start());
console.log(myCar.drive());
console.log(myCar.park());
console.log(myCar.stop());