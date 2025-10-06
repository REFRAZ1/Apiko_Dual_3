// ✅ Завдання 5. Об’єднання двох масивів

// TODO: Реалізуйте функцію об’єднання двох масивів
function mergeArrays(arr1, arr2) {

    //Використовую оператор SPREAD
    let arr3 = [...arr1, ...arr2];

    return arr3;

}

// Приклади використання:
console.log(mergeArrays([1, 2], [3, 4]));
// Очікується: [1, 2, 3, 4]

console.log(mergeArrays(['a', 'b'], ['c']));
// Очікується: ['a', 'b', 'c']
