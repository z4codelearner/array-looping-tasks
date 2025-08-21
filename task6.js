/**
 * Task 6
Given an array of student objects, print each student’s name and marks.

[
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
]
Expected ooutput:
John scored 85
Alice scored 90
 */

const students = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
];

// সমাধান ১: for loop দিয়ে

for (let a = 0; a< students.length; a++){
    console.log(students[a].name + " Scored " + students[a].marks);
}

// সমাধান ২: for...of loop দিয়ে
for (let student of students){
    console.log(student.name + " Scored " + student.marks);
}

/**
 * ব্যাখ্যা:

Array-এর প্রতিটি element হলো একটি object।

Object-এর property access করতে আমরা object.property ব্যবহার করি।

Loop বা forEach দিয়ে একে একে student-এর name এবং marks নিয়ে প্রিন্ট করি।
 */