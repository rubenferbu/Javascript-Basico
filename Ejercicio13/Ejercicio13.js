/* 
Buscador de nombres: Crea una función que reciba por parámetro un array y el 
valor que desea comprobar que existe dentro de dicho array - comprueba 
si existe el elemento, en caso que existan nos devuelve un true y la 
posición de dicho elemento y por la contra un false. Puedes usar este array 
para probar tu función: 
*/

const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function finderName(array, param) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === param) {
            return { exists: true, position: i };
        }
    }
    return { exists: false, position: -1 };
}

console.log('El resultado de buscar "Tony" es:', finderName(nameFinder, 'Tony'));
console.log('El resultado de buscar "Wanda" es:', finderName(nameFinder, 'Wanda'));