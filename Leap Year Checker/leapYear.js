let year = 2000;
let count = 0;

while (year < 3001) {
    
    if (year%4 === 0 && year%100 > 0) {
        console.log(year);
    } else if (year%4 === 0 && year%100 === 0 && year%400 === 0) {
        console.log(year);
    } else {
        year++;
        continue;
    }

    year++;
    count++;
}

console.log(`There are ${count} leap years between 2000 and 3000`);