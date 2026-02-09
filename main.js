let vendedor = prompt("nome:")
let salario = Number(prompt("salario fixo mensal:"))
let valordevendas = Number(prompt("valor total de vendas feita:"))

let comissao = (valordevendas * 0.15)
let totalareceber = comissao + salario

alert(`O valor a receber é ${totalareceber}`)

//Exer. 2

let codigo1 = prompt("digite o codigo do primeiro produto:")
let valor1 = Number(prompt("o valor do primeiro produto:"))
let quantidade1 = Number(prompt("quantas peças tem:"))

let codigo2 = prompt("digite o codigo do segundo produto:")
let valor2 = Number(prompt("o valor do segundo produto:"))
let quantidade2 = Number(prompt("quantas peças tem:"))

let totalpecas1 = (valor1 * quantidade1)
let totalpecas2 = (valor2 * quantidade2)

let total = (totalpecas1 + totalpecas2)
alert(`VALOR A PAGAR = ${total}`)

//Exer. 3

let distancia = Number(prompt("qual a distancia em km feita: "))
let litros = Number(prompt("quantidades de gasolina gasta: "))

let total = (distancia/litros)

alert(`consumo medio por km é: ${total}`)

//Exer. 4

let num1 = Number(prompt("escreva o numero A:"))
let num2 = Number(prompt("escreva o numero B"))
let num3 = Number(prompt("escreva o numero C"))

let delta = (num2 ** 2) - (4 * num1 * num3)

if (delta <= 0){
  console.log("Impossivel calcular")
} else {
  let x1 = (-num2 + Math.sqrt(delta)) / (2 * num1)
  let x2 = (-num2 - Math.sqrt(delta)) / (2 * num1)

console.log (`o Delta é = ${delta}`)
console.log (`o x1 é = ${x1}`)
console.log (`o x2 é = ${x2}`)
}