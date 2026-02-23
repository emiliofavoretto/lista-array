console.log("conversor de dinheiro")
const precoEmReais = [10, 20, 30, 100]

const precoEmDolar = precoEmReais.map(preco => preco * 14.82);

console.log(precoEmDolar);

console.log("-------------------------------------------------")
console.log("conversor de celsius para Fahrenhreit")
const tempCelsius = [10, 20, 30]

const tempFahrenhreit = tempCelsius.map(temperetura => temperetura * 1.8 + 32)

console.log(tempFahrenhreit)

console.log("-------------------------------------------------")
console.log("conversor de letra minuscula para maiuscula")

const textos = ["bom-dia", "pedra", "biscoito"]

const letraM = textos.map(texto => texto.toUpperCase)

console.log(letraM)
console.log("-------------------------------------------------")
