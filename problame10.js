function factoriul(number) {
    let count = 1;
let result = 1;
while (count <= number) {
    result = count * result
    count++
}
console.log(result);
    
}

factoriul("7")