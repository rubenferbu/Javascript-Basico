/* 
Usa includes: Haz un bucle y muestra por consola todos aquellos valores del array 
que incluyan la palabra "Camiseta". Usa la función .includes de javascript. 
*/

const products = [
  "Camiseta de Pokemon",
  "Pantalón coquinero",
  "Gorra de gansta",
  "Camiseta de Basket",
  "Cinrurón de Orión",
  "AC/DC Camiseta",
];

const camisetas = []; //Array donde guardaremos los productos que incluyan "Camiseta"

for (let i = 0; i < products.length; i++) {
  if (products[i].includes("Camiseta")) {
    camisetas.push(products[i]); 
  }
}
console.log('Los productos que incluyen "Camiseta" son:\n' + camisetas.join('\n'));