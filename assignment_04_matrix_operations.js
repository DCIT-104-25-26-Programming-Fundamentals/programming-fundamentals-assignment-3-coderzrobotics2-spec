// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

function readPositiveInteger(prompt) {
  let value = Number(readlineSync.question(prompt));
  while (!Number.isInteger(value) || value <= 0) {
    console.log('Please enter a positive whole number.');
    value = Number(readlineSync.question(prompt));
  }
  return value;
}

function readMatrix(rows, cols) {
  const matrix = [];
  for (let i = 0; i < rows; i++) {
    let row;
    let valid = false;
    while (!valid) {
      const line = readlineSync.question('Enter row ' + (i + 1) + ': ').trim();
      row = line.split(/\s+/).map(Number);
      valid = row.length === cols && !row.some(isNaN);
      if (!valid) {
        console.log('Enter exactly ' + cols + ' numbers separated by spaces.');
      }
    }
    matrix.push(row);
  }
  return matrix;
}

function printMatrix(matrix) {
  let width = 0;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      const len = String(matrix[i][j]).length;
      if (len > width) {
        width = len;
      }
    }
  }
  for (let i = 0; i < matrix.length; i++) {
    let line = '';
    for (let j = 0; j < matrix[i].length; j++) {
      line += String(matrix[i][j]).padStart(width) + '  ';
    }
    console.log(line.trimEnd());
  }
}

function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];
  for (let j = 0; j < cols; j++) {
    result.push([]);
    for (let i = 0; i < rows; i++) {
      result[j].push(matrix[i][j]);
    }
  }
  return result;
}

function addMatrices(a, b) {
  const result = [];
  for (let i = 0; i < a.length; i++) {
    result.push([]);
    for (let j = 0; j < a[i].length; j++) {
      result[i].push(a[i][j] + b[i][j]);
    }
  }
  return result;
}

function multiplyMatrices(a, b) {
  const m = a.length;
  const n = b.length;
  const p = b[0].length;
  const result = [];
  for (let i = 0; i < m; i++) {
    result.push([]);
    for (let j = 0; j < p; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i].push(sum);
    }
  }
  return result;
}

function partA() {
  console.log('\n--- Part A: Transpose ---');
  const rows = readPositiveInteger('Enter number of rows: ');
  const cols = readPositiveInteger('Enter number of columns: ');
  const matrix = readMatrix(rows, cols);

  console.log('\nOriginal Matrix:');
  printMatrix(matrix);
  console.log('\nTransposed Matrix:');
  printMatrix(transposeMatrix(matrix));
}

function partB() {
  console.log('\n--- Part B: Add Two Matrices ---');
  const rows = readPositiveInteger('Enter number of rows: ');
  const cols = readPositiveInteger('Enter number of columns: ');

  console.log('\nMatrix A:');
  const a = readMatrix(rows, cols);
  console.log('\nMatrix B:');
  const b = readMatrix(rows, cols);

  console.log('\nMatrix A:');
  printMatrix(a);
  console.log('\nMatrix B:');
  printMatrix(b);
  console.log('\nA + B:');
  printMatrix(addMatrices(a, b));
}

function partC() {
  console.log('\n--- Part C: Multiply Two Matrices ---');
  console.log('Matrix A is M x N, Matrix B is N x P.');
  const m = readPositiveInteger('Enter M (rows of A): ');
  const n = readPositiveInteger('Enter N (columns of A / rows of B): ');
  const p = readPositiveInteger('Enter P (columns of B): ');

  console.log('\nMatrix A (' + m + ' x ' + n + '):');
  const a = readMatrix(m, n);
  console.log('\nMatrix B (' + n + ' x ' + p + '):');
  const b = readMatrix(n, p);

  console.log('\nMatrix A:');
  printMatrix(a);
  console.log('\nMatrix B:');
  printMatrix(b);
  console.log('\nA x B:');
  printMatrix(multiplyMatrices(a, b));
}

function main() {
  console.log('Matrix Operations');
  console.log('1. Transpose a matrix');
  console.log('2. Add two matrices');
  console.log('3. Multiply two matrices');
  const choice = readlineSync.question('Choose an option (1-3): ').trim();

  if (choice === '1') {
    partA();
  } else if (choice === '2') {
    partB();
  } else if (choice === '3') {
    partC();
  } else {
    console.log('Error: please choose 1, 2, or 3.');
  }
}

main();
