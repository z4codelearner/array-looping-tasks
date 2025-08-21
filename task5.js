/**
 * Task 5
Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.

Input: [1, 2, 3]

Expected Output:

Original: [1, 2, 3] Copy: [99, 2, 3]
 */

// 1 shallow copy Methods

// Original array
const original = [ 1, 2, 3];
// Step 1: Array copy করা (shallow copy)
const copy = [...original]; // Spread operator ব্যবহার করে copy

// Step 2: Copy-এর প্রথম element পরিবর্তন করা
copy[0] = 99;

console.log('Original', original);
console.log('Copy', copy);


// Slice Method

const copySlice = original.slice(); // slice() দিয়ে copy
copySlice[0] = 99;
console.log('Original', original);
console.log('Copy (Slice)', copySlice);



// Array.from Method

const copuFrom = Array.from(original); // Array.from() দিয়ে copy
copyFrom[0] = 99;

console.log('Original', original);
console.log('Copy (From)', copyFrom);

// Concat Method

const copyConcat = [].concat(original);
copyConcat[0] = 99;
console.log('Original', original);
console.log('Copy (Concat)', copyConcat);

/**
 * ব্যাখ্যা

slice(), Array.from(), concat(), spread operator ([...]) → সবগুলোই shallow copy তৈরি করে।

Simple array (numbers, strings) এর ক্ষেত্রে copy independent।

Copy পরিবর্তন করলে original array প্রভাবিত হবে না।
 */