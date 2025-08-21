/**
 * Task 2
Write a JavaScript code to get the even numbers from an array using any looping technique.

Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

Output:

[12, 98, 76, 46]


 */

const numbers = [12, 98, 5, 41, 23, 78, 46];
const evensNum = [];

//সমাধান ১: for loop দিয়ে

for (let a = 0; a < numbers.length; a++){
    if (numbers[a] % 2 === 0) {
        evensNum.push(numbers[a]);
    }
}console.log(evensNum);
/**
 * ব্যাখ্যা:

for (let a = 0; a < numbers.length; a++)

এখানে লুপ 0 থেকে শুরু করে array এর শেষ index পর্যন্ত ঘুরবে।

a হলো index, যেটা দিয়ে numbers[a] একে একে পাওয়া যাবে।

if (numbers[a] % 2 === 0)

% মানে modulus (ভাগশেষ)।

যদি numbers[a] কে 2 দিয়ে ভাগ করলে ভাগশেষ 0 হয়, তার মানে সংখ্যাটা even (জোড়)।

evensNum.push(numbers[a])

শর্ত পূরণ হলে সেই even সংখ্যা evensNum array তে ঢুকিয়ে দেওয়া হচ্ছে।
 */

//সমাধান ২: while loop দিয়ে
let b = 0;
while(b<numbers.length){
    if(numbers[b] % 2 === 0){
        evensNum.push(numbers[b]);
    }
    b++
}
console.log(evensNum);

/**
 * ব্যাখ্যা:

let b = 0;

এখানে লুপ কাউন্টার b শূন্য থেকে শুরু হয়েছে, মানে array এর প্রথম index থেকে চেক করবে।

while (b < numbers.length)

যতক্ষণ পর্যন্ত b array এর length-এর চেয়ে ছোট থাকবে, লুপ চালু থাকবে।

if (numbers[b] % 2 === 0)

যদি numbers[b] কে 2 দিয়ে ভাগ করলে ভাগশেষ 0 হয় → সেটা even সংখ্যা।

evensNum.push(numbers[b])

তখন সেই even সংখ্যাটা evensNum array-তে যোগ হচ্ছে।

b++

প্রতিবার লুপ শেষে b এক বাড়বে, যাতে পরের index চেক করা যায়।
 */

// সমাধান ৩: for...of loop দিয়ে

for (let num of numbers){
    if(num % 2 === 0){
        evensNum.push(num);
    }
}
console.log(evensNum);

/**
 * ব্যাখ্যা:
 * 
1. for (let num of numbers)

এখানে numbers array এর প্রতিটা মান (value) একে একে num ভ্যারিয়েবলে আসবে।

index ব্যবহার করার দরকার নেই।

2. if (num % 2 === 0)

যদি num কে 2 দিয়ে ভাগ করলে ভাগশেষ 0 হয় → সংখ্যাটা even।

3. evensNum.push(num)

সেই even সংখ্যাটা evensNum array তে যোগ হবে।

4. শেষে console.log(evensNum) দিয়ে আউটপুট দেখা যাবে।
 */