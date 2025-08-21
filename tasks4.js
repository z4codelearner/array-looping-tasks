/**
 * Task 4 (Hard)
Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

Input: const statement = 'I am a hard working person'

Output:

'person working hard a am I'
 */

const statement = 'I am a hard working person';

// Step 1: sentence কে শব্দে ভাগ করা (space দিয়ে)
const words = statement.split(" ");

// Step 2: শব্দগুলোর position reverse করা
const reversedWords = [];
for (let a = words.length - 1; a >= 0; a--){
    reversedWords.push(words[a]);
}

// Step 3: আবার একসাথে জোড়া
const result = reversedWords.join(" ");
console.log(result);


/**
 * মূল পার্থক্য:

split("") → প্রতিটি letter আলাদা হবে → letter reverse

split(" ") → প্রতিটি word আলাদা হবে → word reverse
 */