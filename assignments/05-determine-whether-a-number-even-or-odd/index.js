//Enter a number: 5
//  5 is odd

//Enter a number: 8
//  8 is even

const readline = require('readline-sync');

const number = Number(readline.question('Enter a number: '));

if (number % 2 === 0) {
    console.log(number + ' is ' + ' even')
}
else {
    console.log(number + ' is ' + ' odd')
}