/*
var nome = "texto";
let idade = 123
const documento = 456789;

console.log(documento)

//IF - ELSE IF - ELSE
if (idade >= 18||idade <= 24){ //Condição
    console.log("É maior de idade") //Se verdade
} else if (idade >= 25) {
    console.log("É maior de idade - Adulto") 

} else{
    console.log("É menor de idade") //Se falso
}

//SWITCH CASE
switch(idade){
    case 25:
        console.log("Sua classificação é ouro");
        break
    case 26:
        console.log("Sua classificaçãoé prata");
        break
    case 27:
        console.log("Sua classificação é bronze");
        break
    default:
        console.log("Impossível definir sua classificação");
        break
}*/

/* Tipos primitivos de dados
string 
boolean
number
float
object
aray
----------------------------------
Paradigma de programação - uma maneira de traduzir o mundo real para a linguagem de máquina.
a objetos -
de função
imperativo - dá ordens para a máquina realizar processos
----------------------------------------
EXERCICIO
-------------------------------------------
1 - Dada as variaveis x = 1 e y = 5, faça um algoritmo em JS que inverta os valores, ou seja, no fim, x deve ficar ocm 5 e y com 1;

2 - Um triângulo possui 3 lados, faça um algoritmo que indique se um triângulo é equilátero, isósceles ou escaleno;
*/

//Exercicio 1

/*
let x = 1;
let y = 5;
console.log(`X=${x} e Y=${y}`)

if(x == 1 && y == 5) {
    x = 5;
    y = 1;
    console.log(`O valor de x é: ${x} e o de y é: ${y}`);
}

//Exercicio 2
let lado1 = 5
let lado2 = 5
let lado3 = 5

if(lado1 == lado2 && lado2 == lado3 && lado3 == lado1){
    console.log("O triângulo é equilátero")
} else if(lado1 != lado2 && lado2 != lado3 && lado3 != lado1){
    console.log("O triângulo é escaleno")
} else{
    console.log("O triângulo é isósceles")
}
*/

//Laços de repetição
/*
let count = 0
//While
while(count < 10){
    console.log(`Esse é o passo ${count} while`);
    count++;
}
//Do while
do{
    console.log(`Esse é o passo ${count} do while`);
    count++;
} while (count < 20)
//For
for(count = 0; count < 10; count++){
    console.log(`Esse é o passo ${count} for`)
}
*/

//Exercício 3 - Monte um algoritmo que calcule a tabuada do 1 ao 10, utilizando algum dos laços de repetição apresentados.

for(let count = 0; count <= 10; count++){
    for(let count1 = 0; count1 <= 10; count1++){
        console.log(count + " x " + count1 + " = ")
        let x = count
        let y = count1
        let resultado = x * y
        console.log(resultado)
    }
}