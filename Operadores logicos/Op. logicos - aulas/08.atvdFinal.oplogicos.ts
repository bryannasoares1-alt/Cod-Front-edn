
console.log("1 - Função de Soma")
function somar(a: number, b: number): number {
  const resultado: number = a + b;
  return resultado;
}

console.log("=== FUNÇÃO DE SOMA ===");
console.log(`10 + 5 = ${somar(10, 5)}`);
console.log(`20 + 30 = ${somar(20, 30)}`);
console.log(`7 + 8 = ${somar(7, 8)}`);


console.log("2 - Função Par ou Ímpar")
function verificarParOuImpar(n: number): string {
  if (n % 2 === 0) {
    return "Par";
  } else {
    return "Ímpar";
  }
}

console.log("\n=== VERIFICAR PAR OU ÍMPAR ===");
console.log(`Número 2: ${verificarParOuImpar(2)}`);
console.log(`Número 7: ${verificarParOuImpar(7)}`);
console.log(`Número 10: ${verificarParOuImpar(10)}`);
console.log(`Número 15: ${verificarParOuImpar(15)}`);
console.log(`Número 22: ${verificarParOuImpar(22)}`);

console.log("3 - Função de Mensagem Personalizada")
function saudacao(nome: string): void {
  const mensagem: string = `Olá, ${nome}! Bem-vindo ao sistema.`;
  console.log(mensagem);
}

console.log("\n=== SAUDAÇÃO PERSONALIZADA ===");
saudacao("Henry");
saudacao("Bryanna");
saudacao("Carolina");
saudacao("João");