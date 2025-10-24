// 79. Create a person constructor with properties name and age.

function Person(name, age) {
    this.name = name;
    this.age = age;
}
let person1 = new Person("Hementh", 30);
console.log(person1.name); // Output: Hementh
console.log(person1.age);  // Output: 30

// 80. Add a method to the person constructor that returns a greeting message.
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.displayGreeting = function() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}
let person2 = new Person("Hementh", "30");
console.log(person2.displayGreeting()); 

// 81.Create a  Car constructor with brand, model, and year properties.
function Car(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
}
let car1 = new Car("Toyota", "Camry", 2020);
console.log(car1); 

// 82. Modify the Car constructor to include a method that displays car age
function Car(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;               
    this.getCarAge = function(currentYear) {
        return currentYear - this.year;
    }       
}
let car2 = new Car("Honda", "Civic", 2018);
console.log("Car Age:", car2.getCarAge(2024));


// 83. Use this inside a constructor function to refer to an object and modify properties dynamically.

function Laptop(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;                         
    this.applyDiscount = function(discountPercentage) {
        const discountAmount = (this.price * discountPercentage) / 100;
        this.price -= discountAmount;
        return this.price;
    }
}
let laptop1 = new Laptop("Dell", "XPS 13", 1500);
console.log("Price after discount:", laptop1.applyDiscount(10));        

// 84. Create a BankAccount constructor with accountNumber, balance, and methods to deposit and withdraw money.
function BankAccount(accountNumber, initialBalance) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;

    this.deposit = function(amount) {
        this.balance += amount;
        return this.balance;
    }
    this.withdraw = function(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;                 
            return this.balance;
        } else {
            return "Insufficient funds";
        }
    }  
}
let myAccount = new BankAccount("123456789", 1000);
console.log(myAccount.deposit(500));                 
console.log(myAccount.withdraw(200));
console.log(myAccount.withdraw(1500));

// 85. Implement default values in a constructor function when no parameters are provided.
const { method = "Unknown", year = 2020 } = {};
console.log(method);



// 87. Use prototype to add a new method to a constructor function dynamically.
// Constructor function
function Student(name, grades) {
  this.name = name;
  this.grades = grades;
}

// Add a new method dynamically using prototype
Student.prototype.calculateAverage = function() {
  const total = this.grades.reduce((sum, grade) => sum + grade, 0);
  return total / this.grades.length;
};

// Add another method dynamically
Student.prototype.displayInfo = function() {
  console.log(`${this.name}'s average grade is ${this.calculateAverage()}`);
};

// Create student objects
const Student1 = new Student("Arun", [85, 90, 78, 92]);
const Student2 = new Student("Calvin", [70, 75, 80, 68]);

// Call the dynamically added methods
Student1.displayInfo();
Student2.displayInfo();


// 88. Create a Book constructor function with title, author, and price, and filter books based on price.
function Book(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
}

function filterBooksByPrice(books, maxPrice) {
    return books.filter(book => book.price <= maxPrice);
}
let books = [
    new Book("Book1", "Author1", 500),
    new Book("Book2", "Author2", 1500),     
    new Book("Book3", "Author3", 800)
];
let affordableBooks = filterBooksByPrice(books, 1000);
console.log(affordableBooks);

// 89. Implement inheritance in constructor functions where a Manager extends an Employee constructor.
function Employee(name, position) {
    this.name = name;
    this.position = position;
}   
function Manager(name, position, department) {
    Employee.call(this, name, position); 
    this.department = department;
}   
let manager1 = new Manager("Alice", "Manager", "Sales");
console.log(manager1.name);
console.log(manager1.position);
console.log(manager1.department);       


    
// 90. Create a ShoppingCart constructor with an array of products and methods to add, remove, and calculate total price.
function Product(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
}

function ShoppingCart() {
this.items = [];
this.addProduct = function(product) {
this.items.push(product);
};
this.getTotal = function() {
return this.items.reduce((total, item) => total + item.price, 0);
};
}
let cart = new ShoppingCart();
cart.addProduct(new Product("Laptop", 1000, "Electronics"));
cart.addProduct(new Product("Fridge", 20000, "Appliances"));
console.log("Total Price:", cart.getTotal());

// 91.Use new keyword inside a function to create an instance of another constructor function.
function Address1(street, city, pin) {
    this.street = street;
    this.city = city;
    this.pin = pin;
}
function Person2(name, age, street, city, pin) {
    this.name = name;
    this.age = age;
    this.address = new Address1(street, city, pin); 
}                           
let person = new Person2("Hementh", 30, "123 Main St", "chennai", "600021");
console.log(person.address.city);