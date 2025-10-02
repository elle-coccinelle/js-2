// --- STRING MANIPULATION FUNCTIONS ---

function reverseString(s) {
  var reversed = "";
  var i;
  for (i = s.length - 1; i >= 0; i--) {
    reversed = reversed + s[i];
  }
  return reversed;
}

function countCharacters(s) {
  return s.length;
}

function capitalizeWords(s) {
  var result = "";
  var capitalizeNext = 1;
  var i;
  var char;

  for (i = 0; i < s.length; i++) {
    char = s[i];

    if (char === " ") {
      result = result + char;
      capitalizeNext = 1;
    } else {
      if (capitalizeNext === 1) {
        result = result + char.toUpperCase();
        capitalizeNext = 0;
      } else {
        result = result + char;
      }
    }
  }
  return result;
}

// --- ARRAY FUNCTIONS ---

function findMaximum(arr) {
  var max = arr[0];
  var i;
  for (i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMinimum(arr) {
  var min = arr[0];
  var i;
  for (i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

function sumArray(arr) {
  var total = 0;
  var i;
  for (i = 0; i < arr.length; i++) {
    total = total + arr[i];
  }
  return total;
}

function filterArray(arr) {
  var newArr = [];
  var i;
  var newIndex = 0;
  for (i = 0; i < arr.length; i++) {
    if (arr[i] > 10) {
      newArr[newIndex] = arr[i];
      newIndex = newIndex + 1;
    }
  }
  return newArr;
}

// --- MATHEMATICAL FUNCTIONS ---

function factorial(n) {
  var result = 1;
  var i;
  if (n < 0) {
    return -1;
  }
  for (i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}

function isPrime(n) {
  var i;
  if (n <= 1) {
    return 0;
  }
  for (i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return 0;
    }
  }
  return 1;
}

function fibonacciSequence(n) {
  var fib = [];
  var i;

  if (n <= 0) {
    return fib;
  }

  fib[0] = 0;

  if (n === 1) {
    return fib;
  }

  fib[1] = 1;

  for (i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }

  return fib;
}
