//Completa la función que tomando dos números como argumento devuelva el más alto.

function getMaxNumber(numberOne , numberTwo) {
  // insert code
    if (numberOne > numberTwo) {
        return numberOne;
    } else {
        return numberTwo;
    }
}

console.log('El resultado entre 5, 10 es: ' + getMaxNumber(5, 10));
console.log('El resultado entre -3, 2 es: ' + getMaxNumber(-3, 2));
console.log('El resultado entre 7, 7 es: ' + getMaxNumber(7, 7)); 