let num1 = prompt("ingrese el primer lado", "1");
console.log(num1);

let num2 = prompt("ingrese el segundo lado", "1");
console.log(num2);

let num3 = prompt("ingrese un tercer lado", "1");
console.log(num3);

let entero1 = parseInt(num1, 10);
let entero2 = parseInt(num2, 10);
let entero3 = parseInt(num3, 10);

let numeros = [entero1,entero2,entero3];
numeros.sort((a,b) => a - b);

let suma = numeros[0] + numeros[1];

if ((num1 < 1) || (num2 < 1) || (num3 < 1)) {
    console.log("Error! numero/s invalido/s");
} else if ( suma <= numeros[2] ){
    console.log("Error! Lados invalidos!");
} else{
    if ((num1 == num2 && num2 == num3)) {
        console.log("Es un Equilatero");
    } else if ((num1 !== num2) && (num1 !== num3) && (num2 !== num3)) {
        console.log("Es un Escaleno");
    } else if ((num1 === num2) !== num3 || (num1 === num3) !== num2 || (num2 === num1) !== num3) {
        console.log("Es un Isosceles");
    }
}