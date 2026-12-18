let Phrase=require("stagg54-palindrome");

function palindromeTester(){
let string = prompt("Please enter a string for palindrome testing:");
let phrase=new Phrase(string);
if (phrase.isPalindrome()){
  alert(`"${phrase.content}" is a palindrome`);
  } else {
  alert(`"${phrase.content}" Is NOT Palindrome!`);
  }
}

let button=document.querySelector("#palindromeTester");
button.addEventListener("click", function(){ palindromeTester(); });