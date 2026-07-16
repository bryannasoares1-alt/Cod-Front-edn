//atividade 1

for (let i: number = 5; i<= 300; i*=2){
    console.log(i);
}


//atividade 2

let j: number = 50
while(j<=50){
    console.log(j)
    j++;
}


// DESAFIO A:

let soma: number = 0;
for(let i: number = 1; i <= 100; i++){
    soma += i;
}
console.log(soma);

//DESAFIO B:
soma = 0;
for(let i: number = 1; i <= 100; i++){
    if (i % 2 === 1){
        soma += i;
    }
}
console.log(soma);
