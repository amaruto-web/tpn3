import { leerSuperheroes, agregarSuperheroes } from './utils.mjs';

// 1. Unimos los 3 originales con los 4 nuevos
agregarSuperheroes('./superheroes.txt', './agregarSuperheroes.txt');

// 2. Leemos la lista resultante
const listaFinal = leerSuperheroes('./superheroes.txt');

// 3. Mostramos el resultado
console.log('=== LISTA FINAL DE SUPERHÉROES ===');
console.table(listaFinal);
console.log('Total encontrados:', listaFinal.length);