function randomeOdd() {
    let num = Math.ceil(Math.random() * 50);
    if(num % 2 === 1){
        console.log(num)
    }else{
        console.log(num + 1)
    }
    
}

randomeOdd()


