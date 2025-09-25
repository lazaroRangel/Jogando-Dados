function rollDice(parms) {
    let randomNuberPlayer1 = Math.floor(Math.random() * 6) + 1
let randomNuberPlayer2 = Math.floor(Math.random() * 6) + 1

let randomDiceImage = 'dice' + randomNuberPlayer1 + '.png' // dice1.png - dice6.png APOS O SORTEIO ELE VAI PEGAR O NUMERO DE 1 A 6 E CONCATENAR COM DICE E PNG
let randomImmageSource = 'img/' + randomDiceImage // images/dice1.png - images/dice6.png AQUI EKE VAI PEGAR O CAMINHO DA IMAGEM E CONCATENAR COM O NOME DO ARQUIVO 
let image1 = document.querySelectorAll('img')[0]
image1.setAttribute('src', randomImmageSource)

let randomDiceImage2 = 'dice' + randomNuberPlayer2 + '.png' // dice1.png - dice6.png 
let randomImmageSource2 = 'img/' + randomDiceImage2 // images/dice1.png - images/dice6.png 
let image2 = document.querySelectorAll('img')[1]
image2.setAttribute('src', randomImmageSource2)
if (randomNuberPlayer1 > randomNuberPlayer2) {
    document.querySelector('h1').innerHTML = '🏆Jogador 1 Venceu!🎆'
} // SE O JOGADOR 1 TIVER UM NUMERO MAIOR QUE O JOGADOR 2 O COMANDO QUERYSELECTOR VAI PEGAR O H1 E ALTERAR O TEXTO PARA JOGADOR 1 VENCEU
else if (randomNuberPlayer2 > randomNuberPlayer1) {
    document.querySelector('h1').innerHTML = '🏆Jogador 2 Venceu!🎆'
} // SE O JOGADOR 2 TIVER UM NUMERO MAIOR QUE O JOGADOR 1 O COMANDO QUERYSELECTOR VAI PEGAR O H1 E ALTERAR O TEXTO PARA JOGADOR 2 VENCEU 
else  if (randomNuberPlayer1 === randomNuberPlayer2) {
     document.querySelector('h1').innerHTML = 'Empate🥵!'
// SE OS DOIS JOGADORES TIVEREM O MESMO NUMERO O COMANDO QUERYSELECTOR VAI PEGAR O H1 E ALTERAR O TEXTO PARA EMPATE
}
}

// Ativa no clique do botão
document.getElementById('rollBtn').addEventListener('click', rollDice);
    