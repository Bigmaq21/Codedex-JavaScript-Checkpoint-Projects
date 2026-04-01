
for (let i = 1; i <= 15; i++) {
    // checks if number is a multiple of 3 & 5
    if (i%3 === 0 && i%5 === 0) {
        console.log("FizzBuzz");
    } // checks is number is multiple of 3 
    else if (i%3 === 0) { 
        console.log("Fizz");
    } //checks if number is a multiple of 5
    else if (i%5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}  





