
let num1 = prompt("ingrese el primer lado", "1");
console.log(num1);

let num2 = prompt("ingrese el segundo lado", "1");
console.log(num2);

let num3 = prompt("ingrese un tercer lado", "1");
console.log(num3);

if (num1 == num2 && num2 == num3) {
    console.log("Es un Equilatero");
} else if ((num1 !== num2) && (num1 !== num3) && (num2 !== num3)) {
    console.log("Es un Escaleno");
} else if ((num1 === num2) !== num3 || (num1 === num3) !== num2 || (num2 === num1) !== num3) {
    console.log("Es un Isosceles");
}