// atividade 10

let n: number = -30;
if (n > 0){
    console.log("positivo");
} else if (n < 0){
    console.log("negativo");
} else {
    console.log("o número é zero");
}

// atividade 11

let nota_: number = 4.5;
if (nota_ >= 6){
    console.log("Aprovado");
} else if (nota_ >= 4) {
    console.log("recuperação");
} else {
    console.log("reprovado");
}

// Atividade 13

let opcao: number = 4;

console.log("---sistema escolar---");
console.log("1-cadastrar");
console.log("2-consultar");
console.log("3-excluir");
console.log("4-sair");

switch (opcao){
    case 1:
        console.log("cadastrar");
        break;
    case 2:
        console.log ("consultar")
        break;
    case 3:
        console.log("excluir");
        break;
    case 4:
        console.log("sair")
        break;
    default:
        console.log("opção inválida");
        break;
}