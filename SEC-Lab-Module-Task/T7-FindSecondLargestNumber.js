let arr2 = [12, 45, 7, 89, 23];
let first = -Infinity;
let second = -Infinity;
for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] > first) {
    second = first;
    first = arr2[i];
  } else if (arr2[i] > second && arr2[i] != first) {
    second = arr2[i];
  }
}
console.log(second);
