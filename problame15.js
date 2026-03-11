function countSpacilChar(sentence) {
    let count= 0;
    for(let char of sentence){
        if ( !((char >= "A" && char <= "Z") || (char >= 1  && char <= 9) || (char >= 'a' && char <= "z")) ){
            count++
        }
    }
    console.log(`There are ${count} spacial charecter`)
}


countSpacilChar("Hi@JS#123")
