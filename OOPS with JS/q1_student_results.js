class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        return this.marks.reduce((sum, mark) => sum + mark, 0) / this.marks.length;
    }

    getGrade() {
        const average = this.calculateAverage();
        if (average >= 90) return "A";
        if (average >= 75) return "B";
        if (average >= 50) return "C";
        return "F";
    }
}

const students = [
    new Student("Aman", [92, 88, 95]),
    new Student("Riya", [78, 72, 80]),
    new Student("Karan", [40, 45, 35])
];

students.forEach(student => {
    console.log(`${student.name}: Average = ${student.calculateAverage().toFixed(2)}, Grade = ${student.getGrade()}`);
});
