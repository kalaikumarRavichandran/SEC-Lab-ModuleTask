let str2 = "teach";
let rev = "";
for (let i = str2.length - 1; i >= 0; i--) {
  rev += str2[i];
}
if (str2 === rev) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}
