// Por Jaime Merino
// Ejercicio 2
// Escribe un programa que calcule y muestre la suma de todos los números pares
// que se encuentran entre el 1 y el 20 (incluido el 20).

let suma = 0

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    suma += i
  }
}

console.log("La suma de los números pares del 1 al 20 es: " + suma)
