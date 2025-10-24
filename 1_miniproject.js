// Employee managemnent system
function Employee(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
}  
Employee.prototype.increaseSalary = function(amount) {
  this.salary += amount;
  console.log(`${this.name}'s salary increased by Rs.${amount}. New salary: Rs.${this.salary}`);
};
// Create employee objects
const emp1 = new Employee("Arun", "Manager", 60000);
const emp2 = new Employee("Barkath", "Developer", 40000);
const emp3 = new Employee("Chanu", "Designer", 35000);

console.log(emp1);
console.log(emp2);
console.log(emp3);

emp2.increaseSalary(5000);
emp3.increaseSalary(3000);
console.table([emp1, emp2, emp3]);

