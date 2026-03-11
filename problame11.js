function findPerfect(number) {
     let sum = 0;
    for (let i = 1; i <= number ; i++) {
        if (number % i === 0 && i != number){
             sum += i;
        }
    }
    if ( number === sum) {
        console.log(`the number ${number} is perfect number`)
    }else{
         console.log(`the number ${number} is not perfect number`)
    }
}

findPerfect(28)