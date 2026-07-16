/// exemplo do slide

console.log("===EXEMPLO===")
function verificarIdade(
idade: number
): string {
if (idade >= 18) {
return "Maior de idade";
}
return "Menor de idade";
}

console.log(verificarIdade(20));
console.log(verificarIdade(15));



// ATIVIDADE 1: tarefas a, b, c - Funções Simples

console.log("===ATVD 1.PARTE A===")

function apresentar_(): void{
    console.log("Bem-vindo ao curso de JavaScript!")
}

apresentar("bry");
apresentar("carol");
apresentar("rafa");

// b

console.log("==ATVD 1.PARTE B==")

function apresentar1(nome: string): void{
    console.log(`Bem-vindo ${nome}, ao curso de JavaScript!`)
}

apresentar("pedro");
apresentar("henry");
apresentar("rafael");

// c

console.log("==ATVD 1.PARTE C==")

function apresentar(nome: string): void{
    console.log(`Bem-vindo ${nome}, ao curso de JavaScript!`)
}

function exibirData(): void{
    console.log(new Date().toLocaleDateString());
}

apresentar("pennelope");
apresentar("ricard");
apresentar("vini");

exibirData();
exibirData();
exibirData();



// ATIVIDADE 2: 1, 2, 3 - Funções com Parâmetros e Retorno

console.log("===ATVD 2.PARTE 1===")

function calcularArea(base: number, altura: number): number{
    return base * altura; 
}

let area_ = calcularArea(5,9);
console.log (`área: ${area_}`);


// 2 
console.log("==ATVD 2.PARTE 2==")

function converterCelsius_(temp: number):number{
    return (temp * 9/5) +32;
}

console.log(`temp: ${converterCelsius(30)}`);

///3

console.log("==ATVD 2.PARTE 3==")

function converterCelsius(temp: number):number{
    return (temp * 9/5) +32;
}

function saudacaoPersonalizada(nome:string): void{
    console.log (`Olá, ${nome}! Bem-vindo!`);
}

console.log(`temp: ${converterCelsius(30)}`);

saudacaoPersonalizada ("Brybry");

// ATIVIDADE 3

console.log ("===ATVD 3===")

let mensagem = "Global";

function teste() {
let mensagem = "Local";
console.log(mensagem);
}

teste();
console.log(mensagem);

/// atvidade 4

console.log("===ATVD 4===")
///esse dois potnos number é o que vai ser retornado. se não retorna nada, é void
function calcularDesconto (preco: number, percentual: number):number {
    let desconto = preco * percentual;
    let final = preco - desconto;
    return final;
}

let precoFinal = calcularDesconto(1000,0.15);
console.log(precoFinal);