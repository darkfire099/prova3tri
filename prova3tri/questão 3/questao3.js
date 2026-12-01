let quantidade = 2;
let atraso = 3;
if (quantidade >= 3 && atraso <= 0) {
    console.log(`Você não pode alugar mais livro, o usuario já tem ${quantidade} livros.`);
} else if (quantidade < 3 && atraso > 0) {
    console.log(`Negado, você não pode alugar mais livro, o usuario tem um total de atraso de ${atraso} dias.`);
} else if (quantidade >= 3 && atraso > 0) {
    console.log(`Você não pode alugar mais livro, você tem um total de atraso de ${atraso} dias e você já tem ${quantidade} livros.`);
} else {
    console.log("Você pode alugar mais livro.");
}