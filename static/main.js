// Функция priority позволяет получить 
// значение приоритета для оператора.
// Возможные операторы: +, -, *, /.

function priority(operation) {
    if (operation == '+' || operation == '-') {
        return 1;
    } else {
        return 2;
    }
}

// Проверка, является ли строка str числом.
function isNumeric(str) {
    return /^-?\d+(\.\d+)?$/.test(str); // поддеражка отрицальных чисел (добавила) 
}

// Проверка, является ли строка str цифрой.
function isDigit(str) {
    return /^\d{1}$/.test(str);
}

// Проверка, является ли строка str оператором.
function isOperation(str) {
    return /^[\+\-\*\/]{1}$/.test(str);
}

// Функция tokenize принимает один аргумент -- строку
// с арифметическим выражением и делит его на токены 
// (числа, операторы, скобки). Возвращаемое значение --
// массив токенов.

function tokenize(str) {
    let tokens = [];
    let lastNumber = '';
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (isDigit(char) || char == '.') {
            lastNumber += char;
        } else {
            if(lastNumber.length > 0) {
                tokens.push(lastNumber);
                lastNumber = '';
            }
        } 
        if (isOperation(char) || char == '(' || char == ')') {
            if (char === '-' && (i === 0 || str[i-1] === '(' || isOperation(str[i-1]))) {
                lastNumber = '-';
            } else {
                tokens.push(char);
            }
        } 
    }
    if (lastNumber.length > 0) {
        tokens.push(lastNumber);
    }
    return tokens;
}

// Функция compile принимает один аргумент -- строку
// с арифметическим выражением, записанным в инфиксной 
// нотации, и преобразует это выражение в обратную 
// польскую нотацию (ОПН). Возвращаемое значение -- 
// результат преобразования в виде строки, в которой 
// операторы и операнды отделены друг от друга пробелами. 
// Выражение может включать действительные числа, операторы 
// +, -, *, /, а также скобки. Все операторы бинарны и левоассоциативны.
// Функция реализует алгоритм сортировочной станции 
// (https://ru.wikipedia.org/wiki/Алгоритм_сортировочной_станции).

function compile(str) {
    let out = [];
    let stack = [];
    for (token of tokenize(str)) {
        if (isNumeric(token)) {
            out.push(token);
        } else if (isOperation(token)) {
            while (stack.length > 0 && isOperation(stack[stack.length - 1]) && priority(stack[stack.length - 1]) >= priority(token)) {
                out.push(stack.pop());
            }
            stack.push(token);
        } else if (token == '(') {
            stack.push(token);
        } else if (token == ')') {
            while (stack.length > 0 && stack[stack.length-1] != '(') {
                out.push(stack.pop());
            }
            stack.pop();
        }
    }
    while (stack.length > 0) {
        out.push(stack.pop());
    }
    return out.join(' ');
}

// Функция evaluate принимает один аргумент -- строку 
// с арифметическим выражением, записанным в обратной 
// польской нотации. Возвращаемое значение -- результат 
// вычисления выражения. Выражение может включать 
// действительные числа и операторы +, -, *, /.
// Вам нужно реализовать эту функцию
// (https://ru.wikipedia.org/wiki/Обратная_польская_запись#Вычисления_на_стеке).

function evaluate(str) { /// your code here ///
    const tokens = str.split(' ');
    const stack = [];
    
    for (let token of tokens) {
        if (isNumeric(token)) {
            // Добавляем число в стек
            stack.push(parseFloat(token));
        } else if (isOperation(token)) {
            // Извлекаем два операнда из стека
            const b = stack.pop();
            const a = stack.pop();
            
            // Выполняем операцию и помещаем результат обратно в стек
            let result;
            switch (token) {
                case '+':
                    result = a + b;
                    break;
                case '-':
                    result = a - b;
                    break;
                case '*':
                    result = a * b;
                    break;
                case '/':
                    result = a / b;
                    break;
            }
            stack.push(result);
        }
    }

    // В стеке должен остаться один элемент - результат
    const result = stack[0];
     // Округляем до двух знаков после запятой
    return Math.round(result * 100) / 100;
}

// Функция clickHandler предназначена для обработки 
// событий клика по кнопкам калькулятора. 
// По нажатию на кнопки с классами digit, operation и bracket
// на экране (элемент с классом screen) должны появляться 
// соответствующие нажатой кнопке символы.
// По нажатию на кнопку с классом clear содержимое экрана 
// должно очищаться.
// По нажатию на кнопку с классом result на экране 
// должен появиться результат вычисления введённого выражения 
// с точностью до двух знаков после десятичного разделителя (точки).
// Реализуйте эту функцию. Воспользуйтесь механизмом делегирования 
// событий (https://learn.javascript.ru/event-delegation), чтобы 
// не назначать обработчик для каждой кнопки в отдельности.

function clickHandler(event) { /// your code here ///
    const screen = document.querySelector('.screen span');
    const target = event.target;
    
    // Проверяем, что кликнули по кнопке
    if (!target.classList.contains('key')) return;
    
    if (target.classList.contains('digit') || 
        target.classList.contains('operation') || 
        target.classList.contains('bracket')) {

        const value = target.textContent;
       // если нажали ".", проверяем текущую часть числа
        if (value === '.') {
            const parts = screen.textContent.split(/[\+\-\*\/\(\)]/); 
            const last = parts[parts.length - 1]; // текущее число
            if (last.includes('.')) return; // уже есть точка — не добавляем
            if (last === '' || last === '-') screen.textContent += '0'; // ставим 0 перед точкой
        }
        screen.textContent += value;
    } 
    else if (target.classList.contains('clear')) {
        // Очищаем экран
        screen.textContent = '';
    } 
    else if (target.classList.contains('result')) {
        try {
            const expression = screen.textContent;
            if (expression === '') return;
            
            // Преобразуем в обратную польскую нотацию
            const rpn = compile(expression);
            // Вычисляем результат
            const result = evaluate(rpn);
            // Выводим результат с точностью до двух знаков
            screen.textContent = result;
        } catch (error) {
            // В случае ошибки просто показываем "Error"
            screen.textContent = 'Ошибка';
        }
    }
}

// Назначьте нужные обработчики событий.
window.onload = function () { /// your code here ///
    // Используем делегирование событий - вешаем один обработчик на контейнер кнопок
    const buttonsContainer = document.querySelector('.buttons');
    buttonsContainer.addEventListener('click', clickHandler);
}