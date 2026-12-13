const readline = require('readline-sync')

const firstNumber = Number(readline.question('Enter first number: '));
const secondNumber = Number(readline.question('Enter second number: '));
const thirdNumber = Number(readline.question('Enter third number: '));

const average = (firstNumber + secondNumber + thirdNumber) / 3;

console.log('\nThe average of ' + firstNumber + ', ' + secondNumber + ', ' + thirdNumber + ' is ' + average);