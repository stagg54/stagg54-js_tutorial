let Phrase=require("stagg54-palindrome");

function palindromeTester(){
  let string = prompt("Please enter a string for palindrome testing:");
  let phrase=new Phrase(string);
  let palindromeResult=document.querySelector("#palindromeResult");
  if (phrase.isPalindrome()){
    palindromeResult.textContent=`"${phrase.content}" is a palindrome`;
    } else {
    palindromeResult.textContent=`"${phrase.content}" Is NOT Palindrome!`;
  }
}
// use textContent instead of innerHTML

let form =document.querySelector("#palindromeTester");
form.addEventListener("submit", function(event){
  event.preventDefault();
  palindromeTester();
});