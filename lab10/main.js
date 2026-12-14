"use strict";

// Якщо вказано max, потрібне ціле число від 1 до max.
function readNumber(message, max) {
    let text, value;
    do {
        text = prompt(message);
        if (text === null) return null;

        value = Number(text.trim().replace(",", "."));
        if (text.trim() === "" || !Number.isFinite(value)) {
            alert("Введіть число.");
        } else if (max && (!Number.isInteger(value) || value < 1 || value > max)) {
            alert("Введіть ціле число від 1 до " + max + ".");
        } else {
            return value;
        }
    } while (true);
}

function showResult(id, text) {
    document.getElementById(id).textContent = text;
    console.log(text);
}

// Завдання 1. Верхня і нижня частини ромба симетричні.
function drawDiamond() {
    const n = readNumber("Введіть розмір ромба n (1–500)", 500);
    if (n === null) return;

    let diamond = "";
    for (let row = 1; row <= 2 * n - 1; row++) {
        const level = n - Math.abs(n - row);
        let line = " ".repeat(n - level);

        // Після 9 виводимо останню цифру числа, щоб зберегти ширину.
        for (let j = 1; j <= level; j++) {
            line += j % 10;
        }
        for (let j = level - 1; j >= 1; j--) {
            line += j % 10;
        }
        if (row > 1) diamond += "\n";
        diamond += line;
    }
    showResult("result1", diamond);
}

// Завдання 2. Виводимо всі дроби й одночасно обчислюємо суму.
function harmonicSeries() {
    const n = readNumber("Скільки членів ряду додати? (1–10000)", 10000);
    if (n === null) return;

    let sum = 0;
    let series = "";
    let i = 1;
    while (i <= n) {
        series += i === 1 ? "1" : " + 1/" + i;
        sum += 1 / i;
        i++;
    }
    const result = Number(sum.toFixed(10));
    showResult("result2", "S = " + series + "\nСума = " + result);
}

// Завдання 3. Загадуємо число один раз на початку гри.
function guessNumber() {
    const secret = Math.floor(Math.random() * 20) + 1;
    let guess;
    let attempts = 0;
    let history = "";

    do {
        guess = readNumber("Вгадайте ціле число від 1 до 20", 20);
        if (guess === null) {
            showResult("result3", history + "Гру зупинено.");
            return;
        }

        attempts++;
        if (guess !== secret) {
            const hint = guess < secret ? "більше" : "менше";
            history += guess + " → " + hint + "\n";
            alert("Загадане число " + hint + ".");
        }
    } while (guess !== secret);

    const message = "Ви вгадали число " + secret + "! Кількість спроб — " + attempts + ".";
    alert(message);
    showResult("result3", history + message);
}

document.getElementById("task1").onclick = drawDiamond;
document.getElementById("task2").onclick = harmonicSeries;
document.getElementById("task3").onclick = guessNumber;
document.getElementById("clear").onclick = function () {
    for (let i = 1; i <= 3; i++) {
        document.getElementById("result" + i).textContent = "";
    }
};
