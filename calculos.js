const unidade = 50, quantidade = 3;
const desconto = 10, frete = 15;

let valor = unidade*quantidade;
let valor_final = 0;

console.log("Você comprou " + quantidade + " produto(s) de R$" + unidade);
console.log("Subtotal de R$" + valor);

if (valor >= 150) {
    let valor_descontar = valor/(100/desconto);
    valor_final = valor-valor_descontar;
    console.log("Desconto de " + desconto + "% aplicado. (R$" + valor_descontar + " de desconto)");
    console.log("Compra acima de R$150, o frete será grátis.");
} else if (valor > 100) {
    let valor_descontar = valor/(100/desconto);
    valor_final = valor-valor_descontar;
    console.log("Desconto de " + desconto + "% aplicado. (R$" + valor_descontar + " de desconto)");
    console.log("Frete de R$" + frete + " adicionado.");
    valor_final += frete;
} else {
    valor_final = valor;
    valor_final = valor+frete;
    console.log("Nenhum desconto aplicado.");
    console.log("Frete de R$" + frete + " adicionado.");
}

console.log("O valor final foi de R$" + valor_final);