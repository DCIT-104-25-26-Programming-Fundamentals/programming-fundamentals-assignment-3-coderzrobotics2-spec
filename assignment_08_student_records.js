// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 8
// =============================================================================
//
// TASK: Student Record Management System
//
// Build a console-based program that stores and manages student information.
// Each student is represented as a JavaScript object containing:
//
//   - name   : the student's full name  (string)
//   - id     : a unique student ID number (number, e.g. 20240001)
//   - scores : an array of scores from multiple assessments (e.g. [75, 88, 90])
//
// Example object:
//   { name: "Alice Mensah", id: 20240001, scores: [78, 85, 90] }
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_08_student_records.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Student
//      - Ask the user to enter the student's name and ID.
//      - Ask how many scores to enter, then collect each score one by one.
//      - Save the student object and confirm it was added.
//
//   2. Display All Students
//      - Print a formatted table showing every student's:
//          Name, ID, individual scores, and their average score.
//      - If no students have been added yet, print a message saying so.
//
//   3. Calculate Average Score for a Specific Student
//      - Ask the user to enter a student ID.
//      - Find the student and print their average score.
//      - If the ID is not found, print an error message.
//
//   4. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ================================
//      STUDENT RECORD SYSTEM MENU
//   ================================
//   1. Add student
//   2. Display all students
//   3. Calculate average score
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Student name: Alice Mensah
//   Student ID: 20240001
//   How many scores? 3
//   Enter score 1: 78
//   Enter score 2: 85
//   Enter score 3: 90
//   Student "Alice Mensah" added successfully.
//
//   Enter your choice (1-4): 3
//   Enter student ID: 20240001
//   Alice Mensah's average score: 84.33
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store all student records in an array of objects.
// - Average scores must be displayed to 2 decimal places (use .toFixed(2)).
// - Each feature MUST be in its own function (see scaffold below).
// - Handle invalid menu choices and missing student IDs gracefully.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

let students = [];

function showMenu() {
  console.log('\n================================');
  console.log('   STUDENT RECORD SYSTEM MENU');
  console.log('================================');
  console.log('1. Add student');
  console.log('2. Display all students');
  console.log('3. Calculate average score');
  console.log('4. Quit');
}

function calculateAverage(scores) {
  if (scores.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return sum / scores.length;
}

function findStudentById(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return students[i];
    }
  }
  return null;
}

function addStudent() {
  const name = readlineSync.question('Student name: ').trim();
  if (name === '') {
    console.log('Error: name cannot be empty.');
    return;
  }

  const id = Number(readlineSync.question('Student ID: '));
  if (!Number.isInteger(id) || id <= 0) {
    console.log('Error: ID must be a positive whole number.');
    return;
  }
  if (findStudentById(id) !== null) {
    console.log('Error: a student with that ID already exists.');
    return;
  }

  const count = Number(readlineSync.question('How many scores? '));
  if (!Number.isInteger(count) || count <= 0) {
    console.log('Error: number of scores must be a positive whole number.');
    return;
  }

  const scores = [];
  for (let i = 1; i <= count; i++) {
    let score = Number(readlineSync.question('Enter score ' + i + ': '));
    while (isNaN(score)) {
      console.log('That is not a valid number. Try again.');
      score = Number(readlineSync.question('Enter score ' + i + ': '));
    }
    scores.push(score);
  }

  students.push({ name: name, id: id, scores: scores });
  console.log('Student "' + name + '" added successfully.');
}

function displayStudents() {
  if (students.length === 0) {
    console.log('No students have been added yet.');
    return;
  }

  console.log('\n' + 'Name'.padEnd(20) + 'ID'.padEnd(12) + 'Scores'.padEnd(25) + 'Average');
  console.log('-'.repeat(65));
  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    console.log(
      s.name.padEnd(20) +
      String(s.id).padEnd(12) +
      s.scores.join(', ').padEnd(25) +
      calculateAverage(s.scores).toFixed(2)
    );
  }
}

function showStudentAverage() {
  const id = Number(readlineSync.question('Enter student ID: '));
  const student = findStudentById(id);
  if (student === null) {
    console.log('Error: no student found with that ID.');
    return;
  }
  console.log(student.name + "'s average score: " + calculateAverage(student.scores).toFixed(2));
}

function main() {
  let running = true;
  while (running) {
    showMenu();
    const choice = readlineSync.question('Enter your choice (1-4): ').trim();

    if (choice === '1') {
      addStudent();
    } else if (choice === '2') {
      displayStudents();
    } else if (choice === '3') {
      showStudentAverage();
    } else if (choice === '4') {
      console.log('Goodbye!');
      running = false;
    } else {
      console.log('Error: please enter a number from 1 to 4.');
    }
  }
}

main();
