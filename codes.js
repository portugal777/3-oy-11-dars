// 1-masala: unique so’zlarni toping
function findUniqueWords(str) {
  let words = str.split(" ");
  return words.filter(word => words.indexOf(word) === words.lastIndexOf(word));
}
let str = "apple banana apple orange banana orange grape cherry";
console.log(findUniqueWords(str)); // ['grape', 'cherry']

// 2-masala: array ichidagi eng uzun so’zni toping
function findLongestWord(words) {
  return words.reduce((a, b) => (a.length >= b.length ? a : b));
}
let words = ["apple", "banana", "grapefruit", "kiwi"];
console.log(findLongestWord(words)); // "grapefruit"

// 3-masala: raqamlarni joylashuvini teskari aylantiring
function reverseNumbers(str) {
  let nums = str.match(/\d/g);
  if (!nums) return str;
  return str.replace(/\d/g, () => nums.pop());
}
let str2 = "ab1cd2ef3gh";
console.log(reverseNumbers(str2)); // "ab3cd2ef1gh"

// 4-masala: ikki array orasidagi umumiy elementlarni toping
function findCommonElements(arr1, arr2) {
  return arr1.filter(num => arr2.includes(num));
}
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [4, 5, 6, 7, 8];
console.log(findCommonElements(arr1, arr2)); // [4, 5]

// 5-masala: telefon raqamni formatlash
function formatPhoneNumber(numbers) {
  let str = numbers.join("");
  return `(${str.slice(0,3)}) ${str.slice(3,6)}-${str.slice(6)}`;
}
console.log(formatPhoneNumber([1,2,3,4,5,6,7,8,9,0])); // "(123) 456-7890"
console.log(formatPhoneNumber([5,1,9,5,5,5,4,4,6,8])); // "(519) 555-4468"
console.log(formatPhoneNumber([3,4,5,5,0,1,2,5,2,7])); // "(345) 501-2527"
