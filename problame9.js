function countWord(sentens) {
    let count = 0;
    for (let c of sentens) {
        if (c === ' ') {
            count++;
        }
    }
    console.log(count + 1);
    
}

countWord('Hello World from JavaScript class');