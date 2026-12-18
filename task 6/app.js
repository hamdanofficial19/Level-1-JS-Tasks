let firstNum = +prompt("Enter any first number");
let secondNum = +prompt("Enter any second number");

alert("Press f12 or crtl + shift + I and go to console section for output");

let add = firstNum + secondNum;
let sub = firstNum - secondNum;
let mult = firstNum * secondNum;
let div = firstNum / secondNum;

let final = `
First Number is ${firstNum},
Second Number is ${secondNum},
The Addition of ${firstNum} & ${secondNum} is ${add},
The Subtraction of ${firstNum} & ${secondNum} is ${sub},
The Multiplication of ${firstNum} & ${secondNum} is ${mult},
The Division of ${firstNum} & ${secondNum} is ${div}.`

console.log(final);