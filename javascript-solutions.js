// Problem 1: Reverse a String
// Logic: Split string into array, reverse the array, join back to string
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Test
console.log('Problem 1: Reverse a String');
console.log(reverseString("hello")); // "olleh"
console.log('---');


// Problem 2: Count Vowels in a String
// Logic: Loop through each character and check if it's a vowel
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    
    return count;
}

// Test
console.log('Problem 2: Count Vowels in a String');
console.log(countVowels("programming")); // 3
console.log('---');


// Problem 3: Check for Palindrome
// Logic: Reverse the string and compare with original
function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

// Test
console.log('Problem 3: Check for Palindrome');
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
console.log('---');


// Problem 4: Find the Maximum Number
// Logic: Use loop to find largest number
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Test
console.log('Problem 4: Find the Maximum Number');
console.log(findMax([5, 1, 9, 3])); // 9
console.log('---');


// Problem 5: Remove Duplicates from an Array
// Logic: Use filter to remove duplicates
function removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

// Test
console.log('Problem 5: Remove Duplicates from an Array');
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]
console.log('---');


// Problem 6: Sum of All Numbers in an Array
// Logic: Use loop to accumulate sum of all numbers
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// Test
console.log('Problem 6: Sum of All Numbers in an Array');
console.log(sumArray([1, 2, 3, 4])); // 10
console.log('---');


// Problem 7: Find Even Numbers in an Array
// Logic: Use filter to keep only numbers divisible by 2
function findEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// Test
console.log('Problem 7: Find Even Numbers in an Array');
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
console.log('---');


// Problem 8: Capitalize First Letter of Each Word
// Logic: Split into words, capitalize first letter of each, join back
function capitalizeWords(str) {
    return str.split(' ')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
}

// Test
console.log('Problem 8: Capitalize First Letter of Each Word');
console.log(capitalizeWords("hello world")); // "Hello World"
console.log('---');


// Problem 9: Find the Factorial of a Number
// Logic: Multiply all numbers from 1 to n using a loop
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Test
console.log('Problem 9: Find the Factorial of a Number');
console.log(factorial(5)); // 120
console.log('---');


// Problem 10: PingPong Challenge
// Logic: Loop 1-20, check divisibility by 3 and 5 in order
function pingPong() {
    const result = [];
    
    for (let i = 1; i <= 20; i++) {
        // Check if divisible by both 3 and 5 first
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("PingPong");
        }
        // Check if divisible by 3
        else if (i % 3 === 0) {
            result.push("Ping");
        }
        // Check if divisible by 5
        else if (i % 5 === 0) {
            result.push("Pong");
        }
        // Otherwise, push the number itself
        else {
            result.push(i);
        }
    }
    
    return result;
}

// Test
console.log('Problem 10: PingPong Challenge');
console.log(pingPong().join(', '));
// Output: 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16, 17, Ping, 19, Pong
console.log('---');