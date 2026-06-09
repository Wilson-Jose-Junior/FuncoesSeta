function criarpessoa (nome, idade){

return {nome: nome, idade: idade};
}
    console.log(criarpessoa("Wilson", 16));

const criarpessoa2 = (nome, idade) => ({nome: nome, idade: idade});

    console.log(criarpessoa2("Wilson", 16));