/**
 * ask 3
Use a for...of loop to concatenate all the elements of an array into a single string.

Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']

Output:

'TomTimTinTik'

 */

var texts = ['Tom', 'Tim', 'Tin', 'Tik'];
let result = "";

for (text of texts){
    result = result + text;
}
console.log(result);

/**
 * ব্যাখ্যা:

result কে প্রথমে খালি string বানানো হলো।

for...of দিয়ে array-এর প্রতিটি element একে একে নেয়া হচ্ছে।

result += text; মানে প্রতিবার আগেরটার সাথে নতুনটা যোগ হচ্ছে।
 */