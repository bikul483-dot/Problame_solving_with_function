function findPrime(givennumber) {
    for (let i = 2 ; i <= Math.sqrt(givennumber) ; i++){
        if(givennumber % i === 0){
            console.log(`The number ${givennumber} is not a prime number`);
            return;
        }
    }
    console.log(`The number ${givennumber} is a prime number`);
}


findPrime(7)