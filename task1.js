/**
 * Task 1
Write a JavaScript code to reverse the array colors without using the reverse method.

Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']

Output:

['orange', 'yellow', 'green', 'blue', 'red']

 */
// সমাধান ১: for loop + unshift() ব্যবহার করে


const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

const reversed = [];

for (let a = 0; a < colors.length; a++){
    reversed.unshift(colors[a]); // শুরুতে ঢুকাচ্ছে
}
console.log(reversed);

// সমাধান ২: for loop + push() ব্যবহার করে (শেষ থেকে শুরু)

for (let b = colors.length-1; b>= 0; b--){
    reversed.push(colors[b]);
}
console.log(reversed);

/**
 * ব্যাখ্যা:

colors.length - 1

ধরো colors = ['red', 'blue', 'green', 'yellow', 'orange']

colors.length = 5

colors.length - 1 = 4 (মানে শেষ index)

তাই b = 4 থেকে loop শুরু হচ্ছে।

b >= 0; b--

শর্ত অনুযায়ী b যতক্ষণ না 0 এর চেয়ে ছোট হয়, ততক্ষণ loop চলবে।

আর b-- মানে প্রত্যেকবার b এক করে কমবে।

মানে প্রথমে b = 4, তারপর 3, তারপর 2, তারপর 1, শেষে 0।

reversed.push(colors[b]);

colors[b] মানে colors array-র ঐ index-এর মান।

push() দিয়ে reversed array-তে সেই মান যোগ হচ্ছে।

* কাজের ধাপ:

প্রথমবার: b = 4 → colors[4] = 'orange' → reversed = ['orange']

দ্বিতীয়বার: b = 3 → colors[3] = 'yellow' → reversed = ['orange', 'yellow']

তৃতীয়বার: b = 2 → colors[2] = 'green' → reversed = ['orange', 'yellow', 'green']

চতুর্থবার: b = 1 → colors[1] = 'blue' → reversed = ['orange', 'yellow', 'green', 'blue']

পঞ্চমবার: b = 0 → colors[0] = 'red' → reversed = ['orange', 'yellow', 'green', 'blue', 'red']

👉 শেষ পর্যন্ত reversed এ পুরো colors array উল্টে (reverse) চলে আসবে।
 */


// সমাধান ৩: Array destructuring (in-place swap করে)

for ( let c = 0, d = colors.length - 1; c < d; c++, d--){
    //swap
    let temp = colors[c];
    colors[c] = colors[d];
    colors[d] = temp;
}
console.log(colors);

/**
 * ব্যাখ্যা:

শুরুতে দুইটা ভ্যারিয়েবল:

c = 0 → শুরু index (array-এর বাম দিক থেকে)

d = colors.length - 1 → শেষ index (array-এর ডান দিক থেকে)

শর্ত c < d:

যতক্ষণ না বামদিকের index c ডানদিকের index d এর সমান বা বড় হয়ে যায়, ততক্ষণ loop চলবে।

c++, d--:

প্রতিবার লুপের শেষে:

c এক ধাপ সামনে যাবে

d এক ধাপ পিছনে আসবে

Swap (অদলবদল):

temp এ colors[c] রেখে দেওয়া হচ্ছে।

তারপর colors[c] = colors[d]

শেষে colors[d] = temp

মানে array-এর বামদিকের মান আর ডানদিকের মান অদলবদল হচ্ছে।
 */


/**
 * উদাহরণ:

ধরো

let colors = ['red', 'blue', 'green', 'yellow', 'orange'];

প্রথমবার (c=0, d=4)
swap: red ↔ orange
→ ['orange', 'blue', 'green', 'yellow', 'red']

দ্বিতীয়বার (c=1, d=3)
swap: blue ↔ yellow
→ ['orange', 'yellow', 'green', 'blue', 'red']

তৃতীয়বার (c=2, d=2)
এখানে c = d, শর্ত c < d আর true না, লুপ বন্ধ হয়ে যাবে।

👉 Final result:

['orange', 'yellow', 'green', 'blue', 'red']


মানে তুমি colors array টাকেই সরাসরি উল্টে ফেলেছো (নতুন array বানানোর দরকার হয়নি)।
 */