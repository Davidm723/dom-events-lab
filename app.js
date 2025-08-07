const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');

let firstNum = '';
let secondNum = '';
let operator = '';
let currentNum = '';

function defaultDisplay(value) {
    if(value === ''){
        display.textContent = '0';
    } else {
        display.textContent = value;
    }
    console.log(display.textContent);
}

defaultDisplay('');

numberButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        secondNum += event.target.textContent;
        defaultDisplay(secondNum);
    })
});

operatorButtons.forEach((button) => {
    button.addEventListener('click', (event)=>{
        if(event.target.textContent === 'C'){
            firstNum = '';
            secondNum = '';
            operator = '';
            currentNum = '';
            defaultDisplay('');
        } else {
            operator = event.target.textContent;
            firstNum = secondNum;
            secondNum = '';
            defaultDisplay('');
        }
    })
})

equalsButton.addEventListener('click', function(){
    let num1 = parseInt(firstNum);
    let num2;
    if(secondNum === ''){
        num2 = parseInt(currentNum);
    } else {
        num2 = parseInt(secondNum);
    }

    if(secondNum !== ''){
        currentNum = secondNum;
    }

    let answer;

    if(operator === '+'){
        answer = num1 + num2;
    } else if (operator === '-'){
        answer = num1 - num2;
    } else if (operator === '*'){
        answer = num1 * num2;
    } else if (operator === '/'){
        answer = num1 / num2;
    }

    defaultDisplay(answer);
    firstNum = answer.toString();
    secondNum = '';
})