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
}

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
*/