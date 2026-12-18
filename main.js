let Phrase=require("stagg54-palindrome");
let string = prompt("Please enter a string for palindrome testing:")
let phrase=new Phrase(string);
if (phrase.isPalindrome()){
  alert("Is Palindrome");
  } else {
  alert("Is NOT Palindrome!")
}