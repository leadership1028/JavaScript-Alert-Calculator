let num1 = prompt("Enter first number","1");
let num2 = prompt("Enter second number","2");
let operater = prompt("Select an operater in Add,Minus,Divide,Multiply","Add");
let convertedNum1 = Number(num1);
let convertedNum2 = Number(num2);
if(operater === "Add"){
    alert( convertedNum1 + +  convertedNum2)
}
if(operater === "Minus"){
    alert( convertedNum1 -  convertedNum2)
}
if(operater === "Divide"){
    alert( convertedNum1 /  convertedNum2)
}
if(operater === "Multiply"){
    alert( convertedNum1 *  convertedNum2)
}
