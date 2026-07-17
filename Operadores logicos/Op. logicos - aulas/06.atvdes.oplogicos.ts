//atividade 1 - Criar e Exibir um Array / Crie um array com exatamente 5 números inteiros e exiba todos os elementos no console. Tente as três formas de iteração.

console.log("at 1- For classico")
let numeros: number[] = [22, 34, 55, 78, 99];

console.log("at 1- For classico")
for(let i: number = 0; i < numeros.length; i++){
    console.log(`índice ${i}: ${numeros[i]}`);
    i++;
}

//atividade 2 -

console.log("at 2-For...of:");
for(let n of numeros){
    console.log(n);
}

//atvidade 3

console.log("atv 3 - Foreach")
numeros.forEach(
    (n,i) => {
        console.log(`índice: ${i}: ${n}`);
    } 
);




/// teste

console.log("teste")
let vet = [2, 5, 1, 8, 0]
for (let n of vet){
    if (n%2!==0){
        n
    }
}

// parametro é algo de fora que passo pra dentro da minha função
// colocar dentro da chave é oq vai ser feito pela função 
// dentro do n está a posicao do vetor e i posicao de indice do vetor. a posiçso de i e n importa