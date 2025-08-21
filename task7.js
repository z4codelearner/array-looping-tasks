/**
 * Task 7
Given a 2D array, update the value at second row first item to 99 and print the updated array.

input:

[
  [1, 2],
  [3, 4],
  [5, 6]
]
Expected Array:

[
  [1, 2],
  [99, 4],
  [5, 6]
]
 */

const arr = [
    [1,2],
    [3,4],
    [5,6]
];

// Update value at second row, first item

arr[1][0] = 99;

console.log(arr);

/**
 * ব্যাখ্যা

2D array-এ row access করতে index ব্যবহার করা হয়: arr[rowIndex][colIndex]

এখানে arr[1][0] হলো second row, first column।

arr[1][0] = 99 দিলে শুধু সেই element update হয়, বাকিগুলো অক্ষত থাকে।
 */