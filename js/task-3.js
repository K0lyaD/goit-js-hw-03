// function filterArray(numbers, value) {
//   var total = [];
//   for (var i = 0; i < numbers.length; i++) {
//     if (numbers[i] > value) {
//       total.push(numbers[i]);
//     }
//   }
//   return total;
// }

function filterArray(numbers, value) {
  return numbers.filter((number) => number > value);
}

console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]

