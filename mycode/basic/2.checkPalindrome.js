// Write a JavaScript function to check whether a given string is a palindrome.



// reverse a string


function checkPalindrome(string) {
    let reverse = ''
    for (let i = string.length - 1; i >= 0; i--) {
        reverse = reverse + string[i]

    }
    //  console.log(reverse)
    return reverse === string


}

const data = checkPalindrome("Ajay")
console.log(data)




//  two pointers approach

function twoPointers(string) {
    let start = 0
    let end = string.length - 1

    for (let i = 0; i <= string.length / 2; i++) {
        if (start === end) {
            string[start] = string[end]
           return true
        }
        start++;
        end--

    }
    return false




}

const twop=twoPointers("aba")
console.log(twop)





// palindrome using while


function whilepalindrome(string){
let start=0;
let end=string.length-1

while(start<end){
    if(string[start]!==string[end]){
        return false
    }
start++;
end--;
   
}
return true


}

const result=whilepalindrome("aba")
console.log(result)




