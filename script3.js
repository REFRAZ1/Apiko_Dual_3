// ✅ Завдання 3. Переписування if → switch

let a = Number(prompt('a?', '')); // забрав + бо його небажано юзати

switch (a) {
    case 0:
        alert(0);
        break;
    case 1:
        alert(1);
        break;
    case 2 || 3: // можна також реалізувати як case 2: \n case 3: іт.д.
        alert('2,3');
        break;
    default:
        alert('Помилка');
        break;
}
