//console.log no inicio separa no terminal . for (inicialização; condição; incremento) { ... } // while (condição) { bloco de código atualização da variável }

console.log("números de 10 a 1");
let numero = 10;
while (numero >= 1) {
  console.log(numero);
  numero--;
}

console.log("multiplicação de 1 a 100");
let multiplicacao = 1;
for (let i = 1; i <= 100; i++) {
  multiplicacao *= i;
}

console.log("resultado da multiplicação:");
console.log(multiplicacao);

console.log("números pares entre 1 e 20");
let contador = 1;
do {
  if (contador % 2 === 0) {
    console.log(contador);
  }
  contador++;
} while (contador <= 20);