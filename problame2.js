function findUppercase(str) {
   let count = 0;
    for (let char of str) {
        if (char >= 'A' && char <= 'Z') {
            count++;
        }   
    }
    console.log("Total uppercase letters: " + count);
}

findUppercase("Hello World! This is a Test String.");