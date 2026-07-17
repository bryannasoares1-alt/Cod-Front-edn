let numeros: number[] = [1020, 90, 34, 20, 45, 7, 34, 45, 56, 88];
let soma: number = 0;

let maior: number = numeros [0];
let menor: number = numeros [0]; // só 

for (let n of numeros){
    soma += n;
    if(maior<n){
        maior = n;
    }
    if (menor>n){
        menor = n;
    }
}

console.log(`Soma: ${soma}`);
let media = soma/numeros.length;
console.log(`Média: ${media}`);
console.log(`Maior: ${maior}`);
console.log(`Menor: ${menor}`);