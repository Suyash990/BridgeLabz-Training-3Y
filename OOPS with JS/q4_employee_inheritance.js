class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} works in ${this.department} department.`;
    }
}

class Manager extends Employee {
    work() {
        return `${this.name} manages the ${this.department} department.`;
    }
}

const employee = new Employee("Aman", "IT");
const manager = new Manager("Riya", "HR");

console.log(employee.work());
console.log(manager.work());
