// exemplo de array - vetores

(console.log("vetor"));

let vetor: number[] = [12, 55, 43, 23, 128, 5, 1];

console.log(vetor[0]);
console.log(vetor[1]);
console.log(vetor[3]);
console.log(vetor[4]);

let vetor_: number[] = [];
vetor [0] = 13;
vetor  [3]= 22;

console.log(vetor[0]);
console.log(vetor[1]);
console.log(vetor[3]);
console.log(vetor[4]);

console.log("For:");
for (let i:number=0;i<vetor.length;i++){
    console.log(`[${i}]) -> ${vetor[i]}`);
}

/// exemplo de matriz

(console.log("matriz"));

let matriz: number[][] = [[2,4,3], [7,20,66], [40,1,10]];

console.log(matriz[1][0]);

console.log("For:")
for (let i: number = 0; i < 4; i++){
    for (let j: number = 0; j < 3; j++){
        console.log(matriz[i][j]);
    }
    console.log();
}