let subject1 = +prompt("Enter marks for Subject 1 (out of 100):");
let subject2 = +prompt("Enter marks for Subject 2 (out of 100):");
let subject3 = +prompt("Enter marks for Subject 3 (out of 100):");
let subject4 = +prompt("Enter marks for Subject 4 (out of 100):");
let subject5 = +prompt("Enter marks for Subject 5 (out of 100):");

let obtainedMarks = subject1 + subject2 + subject3 + subject4 + subject5;
let totalMarks = 500;
let percentage = (obtainedMarks / totalMarks) * 100;

console.log("Obtained Marks:", obtainedMarks);
console.log("Total Marks:", totalMarks);
console.log("Percentage:", percentage.toFixed(2) + "%");