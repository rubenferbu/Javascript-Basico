/* 
Valores únicos: Crea una función que reciba por parámetro un array y compruebe 
si existen elementos duplicados, en caso que existan los elimina para retornar 
un array sin los elementos duplicados. Puedes usar este array para probar tu función:
pista (cuando eliminamos algo de un array, su longitud se verá afectada) 
*/
const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(param) {
  // insert code
    let uniqueArray = [];
    for (let i = 0; i < param.length; i++) {
        if (!uniqueArray.includes(param[i])) {
            uniqueArray.push(param[i]);
        }
    }
    return uniqueArray;
}
console.log(`El array sin duplicados es: ${removeDuplicates(duplicates).join(', ')}`);