//Enter miles: 3

//3 miles is equal to 4.82802 kilometers
const readline = require('readline-sync');

const miles = Number(readline.question('Enter miles: '));

const KM_PER_MILE = 1.60934;

const kilometers = miles * KM_PER_MILE;

console.log('\n' + miles + ' miles is equal to ' + kilometers + ' kilometers');