// ✅ Завдання 6. Власна імплементація Array.join()

function myJoin(arr, separator = ",") {

  // separator повинен мати значення за замовчуванням ","
  let newText = arr.join(separator);

  return newText;
  
}

// // Приклади використання:
console.log(myJoin([1, 2, 3], "-"));
// // Очікується: "1-2-3"

console.log(myJoin(["Hello", "world"], " "));
// // Очікується: "Hello world"

console.log(myJoin(["a", "b", "c"]));
// Очікується: "a,b,c"