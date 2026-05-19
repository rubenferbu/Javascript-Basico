/* 
1.1 Consigue el valor "HULK" del array de avengers y muestralo por consola.
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];

1.2 Cambia el primer elemento de avengers a "IRONMAN"
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];

1.3 console numero de elementos en el array usando la propiedad correcta de Array.
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];

1.4 Añade 2 elementos al array: "Morty" y "Summer". 
Muestra en consola el último personaje del array
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];

1.5 Elimina el último elemento del array y muestra el primero y el último por consola.
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];

1.6 Elimina el segundo elemento del array y muestra el array por consola.
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"]; 
*/

const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log(`1.1: El primer superhéroe es ${avengers[0]}`);

avengers[0] = "IRONMAN";
console.log(`1.2: El primer superhéroe ahora es ${avengers[0]}`);
console.log(`1.3: El número de superhéroes es ${avengers.length}`);

const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty", "Summer");
console.log(`1.4: El último personaje es ${rickAndMortyCharacters[rickAndMortyCharacters.length - 1]}`);
rickAndMortyCharacters.pop();
console.log(`1.5: El primer personaje es ${rickAndMortyCharacters[0]} y el último es ${rickAndMortyCharacters[rickAndMortyCharacters.length - 1]}`);
rickAndMortyCharacters.splice(1, 1);
console.log(`1.6: Los personajes restantes son: ${rickAndMortyCharacters.join(", ")}`);



