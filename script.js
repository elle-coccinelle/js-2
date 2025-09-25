/*--------------------------------------------------------------------------------------------------
String Manipulation Functions
--------------------------------------------------------------------------------------------------*/

// Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence.split(' ').map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}

/*--------------------------------------------------------------------------------------------------
Array Functions
--------------------------------------------------------------------------------------------------*/

// Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0);
}

// Filter Array
function filterArray(arr, condition) {
  return arr.filter(condition);
}

/*--------------------------------------------------------------------------------------------------
Mathematical Functions
--------------------------------------------------------------------------------------------------*/

// Factorial
function factorial(n) {
  if (n < 0) return -1;
  if (n === 0) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// Fibonacci Sequence
function fibonacciSequence(terms) {
  if (terms <= 0) {
    return [];
  } else if (terms === 1) {
    return [0];
  }

  const sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    const nextTerm = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextTerm);
  }
  return sequence;
}