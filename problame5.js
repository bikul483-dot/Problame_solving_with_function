function reverse(digits) {
    let reversedDigits = '';    
    for (let i= digits.length - 1; i >= 0; i--) {
        reversedDigits += digits[i];
    }
    console.log(reversedDigits);
}


reverse('12345');