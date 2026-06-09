const numeros = [100, 10, 20, 30, 40];

const MaiorQueVinte = numeros.filter( function(num){
    return num > 20;
})
console.log(MaiorQueVinte);

const MaiorQueVinte = numeros.filter(num => num > 20);
console.log(MaiorQueVinte2);