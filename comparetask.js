const BIG_NUMBER = 1_000_000_000;

let sum = 0;
console.time('Sum Calculation');
for(let i=0 ; i<BIG_NUMBER ; i++){
    sum += i;
}
console.timeEnd('Sum Calculation');
console.log(`Sum from 0 to ${BIG_NUMBER} is ${sum}`);