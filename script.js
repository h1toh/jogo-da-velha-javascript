// Script totalmente feito sem geração de código por IA :D

const container = document.querySelector('#container')
let texto_game = document.querySelector('#textoGame')

const button = document.querySelector('.btn')

button.addEventListener('click', ()=>{
    reiniciarJogo()
})

const X = 1;
const O = 2;
let jogadorAtual = 0;
let jogoAcabou = false

let matriz = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
]

let marcador = ""
let vezDoJogador_X = true
let vezDoJogador_O = false

function reiniciarJogo(){

    jogoAcabou = false;
    vezDoJogador_X = true;
    vezDoJogador_O = false;

    marcador = "";
    jogadorAtual = 0;

    texto_game.innerHTML = '<h1 id="textoGame">Vez do jogador: X</h1>'

    document.querySelectorAll('.item').forEach((div) => {
        div.style.cursor = "pointer"
        div.innerHTML = ''
        matriz = limparMatriz(matriz)
    });

    button.hidden = true
    console.log(matriz)
}

function checarVezDoJogador(){
    if(vezDoJogador_X == true){
        marcador = "X"
        jogadorAtual = X

    } if(!vezDoJogador_X){
        marcador = "O"
        jogadorAtual = O
    }
}

function mudarVezDoJogador(){
    if(vezDoJogador_X == true){
        vezDoJogador_X = false
        vezDoJogador_O = true
        texto_game.innerHTML= '<h1 id="textoGame">Vez do jogador: O</h1>'

    } else if(vezDoJogador_O == true){
        vezDoJogador_O = false
        vezDoJogador_X = true
        texto_game.innerHTML = '<h1 id="textoGame">Vez do jogador: X</h1>'
    }
}

function checarMatriz(){

    console.log(matriz)

    // Linhas e colunas da matriz
    for(let i = 0; i < 3; i++){
        if( matriz[0][i] == matriz[1][i] && 
            matriz[0][i] == matriz[2][i] &&
            matriz[0][i] != 0 ){
            jogoAcabou = true
        }
        if( matriz[i][0] == matriz[i][1] && 
            matriz[i][0] == matriz[i][2] &&
            matriz[i][0] != 0 ){
            jogoAcabou = true
        }

    // Diagonais da matriz
    if( matriz[0][0] == matriz[1][1] &&
        matriz[0][0] == matriz[2][2] &&
        matriz[0][0] != 0 ){
        jogoAcabou = true
    }
    if( matriz[0][2] == matriz[1][1] &&
        matriz[0][2] == matriz[2][0] &&
        matriz[0][2] != 0 ){
        jogoAcabou = true
    }
    }
}

const limparMatriz = matriz => 
    matriz.map(
        linha => linha.map(
            () => 0
        )
    );


for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++){
        
        const div = document.createElement("div");
        div.classList.add('item');

        div.dataset.linha = i;
        div.dataset.coluna = j;

        container.appendChild(div);

        div.addEventListener('click', ()=>{
    
            let linha = Number(div.dataset.linha);
            let coluna = Number(div.dataset.coluna);

            if (jogoAcabou) {
                return;
            }
            
            if(matriz[linha][coluna] == 0){

                div.style.cursor = "pointer"

                checarVezDoJogador()
                
                div.innerHTML = `<h1 class='marcador ${jogadorAtual}'>${marcador}</h1>`
                matriz[linha][coluna] = jogadorAtual

                checarMatriz()

                if (jogoAcabou){

                    document.querySelectorAll('.item').forEach((div) => {
                        div.style.cursor = "default";
                    });

                    texto_game.innerHTML = `O jogador ${marcador} ganhou o jogo!`
                    button.hidden = false

                    return;

                } if (!jogoAcabou) {
                    mudarVezDoJogador()
                }

            }if (matriz[linha][coluna] != 0){
                
                div.style.cursor = "default"


            }
    
        })
    }
}



