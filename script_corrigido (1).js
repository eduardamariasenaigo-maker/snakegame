// CONFIGURAÇÕES
let tamanhoQuadrado = 20;
let velocidade = 100;
let corcobra = "blue";
let corcomida = "red";

// CANVAS
const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");

// JOGO
let cobra = [{x:200, y:200}];
let direcao = {x:0, y:0};
let comida = {x:0, y:0};
let pontos = 0;

criarComida();
main();

function main(){

if(verificarGameOver()){
alert("Game Over! Pontos: " + pontos);
location.reload();
return;
}

setTimeout(function(){

limparTela();
desenharComida();
moverCobra();
desenharCobra();

main();

}, velocidade)
}

// MOVIMENTO
function moverCobra(){

const novaCabeca = {
x: cobra[0].x + direcao.x,
y: cobra[0].y + direcao.y
};

cobra.unshift(novaCabeca);

if(cobra[0].x === comida.x && cobra[0].y === comida.y){
pontos += 10;
criarComida();
}else{
cobra.pop();
}

}

// DESENHOS
function limparTela(){
ctx.fillStyle = "white";
ctx.fillRect(0,0,canvas.width,canvas.height);
}

function desenharCobra(){
ctx.fillStyle = corcobra;

cobra.forEach(pedaco => {
ctx.fillRect(pedaco.x,pedaco.y,tamanhoQuadrado,tamanhoQuadrado);
ctx.strokeStyle = "black";
ctx.strokeRect(pedaco.x,pedaco.y,tamanhoQuadrado,tamanhoQuadrado);
});
}

function desenharComida(){
ctx.fillStyle = corcomida;
ctx.fillRect(comida.x,comida.y,tamanhoQuadrado,tamanhoQuadrado);
}

// COMIDA
function criarComida(){

comida.x = Math.floor(Math.random()*(canvas.width/tamanhoQuadrado))*tamanhoQuadrado;
comida.y = Math.floor(Math.random()*(canvas.height/tamanhoQuadrado))*tamanhoQuadrado;

}

// GAME OVER
function verificarGameOver(){

const bateuParedeEsquerda = cobra[0].x < 0;
const bateuParedeDireita = cobra[0].x >= canvas.width;
const bateuParedeCima = cobra[0].y < 0;
const bateuParedeBaixo = cobra[0].y >= canvas.height;

if(bateuParedeEsquerda || bateuParedeDireita || bateuParedeCima || bateuParedeBaixo){
return true;
}

for(let i=1;i<cobra.length;i++){
if(cobra[i].x === cobra[0].x && cobra[i].y === cobra[0].y){
return true;
}
}

return false;
}

// CONTROLES
window.addEventListener("keydown", event => {

const tecla = event.keyCode;

if(tecla === 37 && direcao.x === 0){
direcao = {x:-tamanhoQuadrado,y:0};
}

if(tecla === 38 && direcao.y === 0){
direcao = {x:0,y:-tamanhoQuadrado};
}

if(tecla === 39 && direcao.x === 0){
direcao = {x:tamanhoQuadrado,y:0};
}

if(tecla === 40 && direcao.y === 0){
direcao = {x:0,y:tamanhoQuadrado};
}

});
