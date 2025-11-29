console.log('Happy developing ✨')
let display = document.getElementById('result');
let currentInput = '';
let operator = '';
let previousInput = '';

// Функция для добавления символов на дисплей
function appendToDisplay(value) {
    // Проверка на повторение операторов
    if (['+', '-', '*', '/'].includes(value)) {
        if (['+', '-', '*', '/'].includes(currentInput.slice(-1))) {
            return; // Не позволяем два оператора подряд
        }
        if (currentInput === '' && value !== '-') {
            return; // Не позволяем оператор в начале, кроме минуса
        }
    }

    // Проверка на точку
    if (value === '.') {
        const lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
        if (lastNumber.includes('.')) {
            return; // Не позволяем две точки в одном числе
        }
    }

    currentInput += value;
    display.value = currentInput;
}

// Функция вычисления
function calculate() {
    if (currentInput === '') return;

    try {
        // Заменяем × на * для вычисления
        let expression = currentInput.replace(/×/g, '*');

        // Проверка на деление на ноль
        if (expression.includes('/0')) {
            throw new Error('Деление на ноль!');
        }

        let result = eval(expression);

        // Округляем до 10 знаков после запятой
        result = Math.round(result * 10000000000) / 10000000000;

        display.value = result;
        currentInput = result.toString();
    } catch (error) {
        display.value = 'Ошибка';
        currentInput = '';
    }
}

// Функция очистки дисплея
function clearDisplay() {
    currentInput = '';
    display.value = '';
    operator = '';
    previousInput = '';
}

// Функция удаления последнего символа
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

// Обработка клавиатуры
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('-');
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault();
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});

// Инициализация
clearDisplay();