const unidade = 10, quantidade = 5;
// const desconto = 10;

let valor = unidade*quantidade;
let valor_final = 0;

console.log("Você comprou " + quantidade + " produto(s) de R$" + unidade);
console.log("Subtotal de R$" + valor);

// if (valor > 100) {
//     let valor_descontar = valor/(100/desconto);
//     valor_final = valor-valor_descontar;
//     console.log("Desconto de " + desconto + "% aplicado. (R$" + valor_descontar + " de desconto)");
// } else {
//     valor_final = valor;
//     console.log("Nenhum desconto aplicado.");
// }

// console.log("O valor final foi de R$" + valor_final);