function isOddOrEven(number){
    switch(number % 2){
        case 0:
            return "Even"
        case 1:
            return "Odd"
        default:
            return "Invalid Number"
    }
}

let num = 9

console.log(isOddOrEven(num))