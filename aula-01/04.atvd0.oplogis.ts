let nota: number = 6;
let frequencia: number = 75;
let mediaPonderada: number = (nota * 0.6) + (frequencia * 0.4);
let reprovado = !(frequencia >= 75); 

console.log("Nota:", nota);
console.log("Frequencia:", frequencia);
console.log("mediaPonderada:", mediaPonderada);

if ((nota >= 6 && frequencia >= 75 )|| nota >= 9){
    console.log("Aprovado");
} else if (frequencia) {
    console.log("Reprovado por falta");
} else {
    console.log("Reprovado");
}
