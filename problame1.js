
function sumOfAll(givenNumber) {
    let sum = 0;
    let digits = givenNumber.toString();
    
    for (let i = 0; i < digits.length; i++) {
        sum += parseInt(digits[i]);
    }
    
    console.log(sum);
}

sumOfAll("1234");