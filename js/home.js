//referencia
var btTabuada = document.getElementById("btTabuada");
var btGame = document.getElementById("btGame");
//Trocar de cor o botão Tabuada
btTabuada.addEventListener("mouseover",function(){
    btTabuada.src = 'img/Botões/tabuadaEscura.png';
});
btTabuada.addEventListener("mouseout",function(){
    btTabuada.src = 'img/Botões/tabuada.png';
});
//Trocar de cor o botão Gamer
btGame.addEventListener("mouseover",function(){
    btGame.src = 'img/Botões/ControleEscuro.png';
});
btGame.addEventListener("mouseout",function(){
    btGame.src = 'img/Botões/Controle.png';
});