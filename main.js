let Phrase=require("stagg54-palindrome");

function palindromeTester(event){
  event.preventDefault();
  let string = event.target.phrase.value;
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
  palindromeTester(event);
});