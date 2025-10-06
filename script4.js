// ✅ Завдання 4. Функція isEmpty(obj)

function isEmpty(obj) {

    let trueOrFalse = true;

  for( let x in obj)
  {
    if( x != '')
    {
        trueOrFalse = false;
    }
  }

  return trueOrFalse;
}

// Приклад роботи:
let schedule = {};

alert(isEmpty(schedule)); // true

schedule["8:30"] = "Вставай";

alert(isEmpty(schedule)); // false
