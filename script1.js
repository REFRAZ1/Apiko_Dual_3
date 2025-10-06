// ✅ Завдання 1. Власна імплементація Array.includes()

// Власна імплементація Array.includes
function myIncludes(array, value = 0) {

    let checkArray = false;

    for (let i = 0; i < array.length; i++) {

        if(array[i] === value)
        {
            checkArray = true;
        }
    }

    return checkArray;
}

// Приклад використання:
console.log(myIncludes([1, 2, 3], 2)); // Очікується: true
console.log(myIncludes([1, 2, 3], 5)); // Очікується: false