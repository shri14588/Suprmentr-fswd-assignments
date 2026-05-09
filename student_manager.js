const students = [
    { name: "Dipta", marks: [85, 90, 78, 92, 88] },
    { name: "Amruta", marks: [72, 65, 80, 70, 75] },
    { name: "Shri", marks: [95, 98, 92, 97, 94] },
    { name: "Rohan", marks: [60, 55, 70, 65, 58] },
    { name: "Sneha", marks: [88, 82, 90, 85, 91] }
];

function calculateAverage(marks) {
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return (total / marks.length).toFixed(2);
}

function getGrade(average) {
    if (average >= 90) return "A+";
    if (average >= 80) return "A";
    if (average >= 70) return "B";
    if (average >= 60) return "C";
    if (average >= 50) return "D";
    return "F";
}

function getHighestScorer(studentList) {
    let highest = studentList[0];
    studentList.forEach(student => {
        if (calculateAverage(student.marks) > calculateAverage(highest.marks)) {
            highest = student;
        }
    });
    return highest;
}

function getLowestScorer(studentList) {
    let lowest = studentList[0];
    studentList.forEach(student => {
        if (calculateAverage(student.marks) < calculateAverage(lowest.marks)) {
            lowest = student;
        }
    });
    return lowest;
}

function addStudent(studentList, name, marks) {
    studentList.push({ name, marks });
    return studentList;
}

function removeStudent(studentList, name) {
    return studentList.filter(s => s.name !== name);
}

function displayStudents(studentList) {
    console.log("\n=== Student Report Card ===\n");
    studentList.forEach(student => {
        const avg = calculateAverage(student.marks);
        const grade = getGrade(parseFloat(avg));
        console.log(`Name: ${student.name}`);
        console.log(`Marks: ${student.marks.join(", ")}`);
        console.log(`Average: ${avg}`);
        console.log(`Grade: ${grade}`);
        console.log("---");
    });
}

displayStudents(students);

const highest = getHighestScorer(students);
const lowest = getLowestScorer(students);

console.log(`\nHighest Scorer: ${highest.name} (Avg: ${calculateAverage(highest.marks)})`);
console.log(`Lowest Scorer: ${lowest.name} (Avg: ${calculateAverage(lowest.marks)})`);

addStudent(students, "Dipta", [77, 83, 79, 81, 85]);
console.log("\nAfter adding Dipta:");
displayStudents(students);

const updatedList = removeStudent(students, "Rohan");
console.log("\nAfter removing Rohan:");
displayStudents(updatedList);
