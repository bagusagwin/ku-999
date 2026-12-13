const readline = require('readline-sync');

const firstNumber = Number(readline.question('Enter first number: '));
const secondNumber = Number(readline.question('Enter second number: '));


//What is 2 + 5 ?

const answer = Number(readline.question('What is ' + firstNumber + ' + ' + secondNumber + ' ? '))

const result = answer === firstNumber + secondNumber;

//2 + 5 = 7 is true
console.log(firstNumber + ' + ' + secondNumber + ' = ' + answer + ' is ' + result);