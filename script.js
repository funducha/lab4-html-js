// ЗАДАНИЕ 2: Переменная с именем
let userName = "Лиза";
console.log("Имя пользователя:", userName);

// ЗАДАНИЕ 3: Числовые переменные
let a = 15;
let b = 30;
console.log("Сумма чисел:", a + b);

// ЗАДАНИЕ 4: Функция приветствия
function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Анна");

// ЗАДАНИЕ 5: Функция квадрата
function square(num) {
    return num * num;
}
console.log("Квадрат числа 5:", square(5));

// ЗАДАНИЕ 6: Мини-калькулятор
let num1 = Number(prompt("Введите первое число:"));
let num2 = Number(prompt("Введите второе число:"));
console.log("Сумма введённых чисел:", num1 + num2);