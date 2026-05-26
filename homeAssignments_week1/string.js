// Function to reverse a string
function reverseString(str) {
    let reversed = "";
 
    // Loop in reverse direction
    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }
 
    return reversed;
}
 
// Function to check palindrome
function checkPalindrome(str) {
    let reversed = reverseString(str);
 
    // Compare original and reversed string
    if (str === reversed) {
        return true;
    } else {
        return false;
    }
}
 
// Test the functions
let word1 = "level";
let word2 = "world";
 
console.log("Original String:", word1);
console.log("Reversed String:", reverseString(word1));
console.log("Is Palindrome?", checkPalindrome(word1));
 
console.log("------------------");
 
console.log("Original String:", word2);
console.log("Reversed String:", reverseString(word2));
console.log("Is Palindrome?", checkPalindrome(word2));