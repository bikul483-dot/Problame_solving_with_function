function removeDigits(sentens) { 
    let result = '';
    for (let c of sentens) {
        if (!(c >= '0' && c <= '9')) {
            result += c;
        }
    }
    console.log(result);
}


removeDigits('H3ll0 W0rld');