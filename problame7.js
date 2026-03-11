function findSmallest(digits) {
    let smallestDigit = 0;
    for (let c of digits) {
        if (c < smallestDigit || smallestDigit === 0) {
            smallestDigit = c;
        }
    }
    console.log(smallestDigit);
}

findSmallest('546534');