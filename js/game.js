//função soma
function btsoma(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //saída
    if (soma.style.display === "none"){
        soma.style.display = "block";
        subtracao.style.display = "none";
        multiplicacao.style.display = "none";
        divisao.style.display = "none";
    }else{
        soma.style.display = "none";
    }
}
//referencia botão
var inSoma = document.getElementById("inSoma");
inSoma.addEventListener("click",btsoma);
//hoversoma
//referencia
var btSomaO = document.getElementById("inSoma");
//associar bt com evento e função
btSomaO.addEventListener("mouseover",function(){
    btSomaO.src = 'img/Botões/Cálculo/maisEscuro.png';
});
btSomaO.addEventListener("mouseout",function(){
    btSomaO.src = 'img/Botões/Cálculo/Mais.png';
});
/*--------------------------------------------------------------*/ 
//SOMA
//aleatorio
var ranNum1s = Math.floor(Math.random() * (10 - 1) + 1);
var ranNum2s = Math.floor(Math.random() * 10);
//img
const imagens = [
    "img/Botões/Números/0.png",
    "img/Botões/Números/1.png",
    "img/Botões/Números/2.png",
    "img/Botões/Números/3.png",
    "img/Botões/Números/4.png",
    "img/Botões/Números/5.png",
    "img/Botões/Números/6.png",
    "img/Botões/Números/7.png",
    "img/Botões/Números/8.png",
    "img/Botões/Números/9.png"
];
//referencia
var num1s = document.getElementById("num1s");
var num2s = document.getElementById("num2s");
//out
num1s.src = imagens[ranNum1s];
num2s.src = imagens[ranNum2s];

//função
function soma(){
    //referencia
    var inRespostas = document.getElementById("inRespostas");
    var outRespostas = document.getElementById("outRespostas");
    //entrada
    var resposta = inRespostas.value;
    //calculo
    var num1s = ranNum1s;
    var num2s = ranNum2s;
    var tabuada = num1s + num2s;
    //saída
    if (tabuada == resposta){
        outRespostas.textContent = "Certo, o valor é: " + tabuada;
    }else{
        outRespostas.textContent = "Errado, o valor é: " + tabuada;
    }
}
//referencia botão
var btRespostas = document.getElementById("btRespostas");
//associar o botão com ação clicar e executar função
btRespostas.addEventListener("click",soma);

//--//
//BTN REFRESH
//referencia btn
var btRecarregarS = document.getElementById("refreshS");
//associar
btRecarregarS.addEventListener("click",function(){
    location.reload();
});
//--//

//mudar cor
btRespostas.addEventListener("mouseover",function(){
    btRespostas.src = 'img/Botões/Cálculo/igualEscuro.png';
});
btRespostas.addEventListener("mouseout",function(){
    btRespostas.src = 'img/Botões/Cálculo/Igual.png';
});
//----------------------------------------------------------------------------------------------
//função subtração
function btsubtracao(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //saída
    if (subtracao.style.display === "none"){
        subtracao.style.display = "block";
        soma.style.display = "none";
        multiplicacao.style.display = "none";
        divisao.style.display = "none";
    }else{
        subtracao.style.display = "none";
    }
}
//referencia botão
var inSubtracao = document.getElementById("inSubtracao");
inSubtracao.addEventListener("click",btsubtracao);
//hoversubratração
//referencia
var btSubtracaoO = document.getElementById("inSubtracao");
//associar bt com evento e função
btSubtracaoO.addEventListener("mouseover",function(){
    btSubtracaoO.src = 'img/Botões/Cálculo/menosEscuro.png';
});
btSubtracaoO.addEventListener("mouseout",function(){
    btSubtracaoO.src = 'img/Botões/Cálculo/Menos.png';
});
/*--------------------------------------------------------------*/
//SUBTRACAO
//Aleatório
var ranNum1su = Math.floor(Math.random() * (10 - 1) + 1);
var ranNum2su = Math.floor(Math.random() * 10);
//referencia
var num1su = document.getElementById("num1su");
var num2su = document.getElementById("num2su");
//out
num1su.src = imagens[ranNum1su];
num2su.src = imagens[ranNum2su];
//função
function subtracao(){
    //referencia
    var inRespostasu = document.getElementById("inRespostasu");
    var outRespostasu = document.getElementById("outRespostasu");
    //entrada
    var resposta = inRespostasu.value;
    var num1su = Number(ranNum1su);
    var num2su = Number(ranNum2su);
    //calculo
    var tabuada = num1su - num2su;
    //saída
    if (tabuada == resposta){
        outRespostasu.textContent = "Certo, o valor é: " + tabuada;
    }else{
        outRespostasu.textContent = "Errado, o valor é: " + tabuada;
    }
}
//referencia botão
var btRespostasu = document.getElementById("btRespostasu");
//associar o botão com ação clicar e executar função
btRespostasu.addEventListener("click",subtracao);

//--//
//BTN REFRESH
//referencia btn
var btRecarregarSu = document.getElementById("refreshSu");
//associar
btRecarregarSu.addEventListener("click",function(){
    location.reload();
});
//--//

//mudar cor
btRespostasu.addEventListener("mouseover",function(){
    btRespostasu.src = 'img/Botões/Cálculo/igualEscuro.png';
});
btRespostasu.addEventListener("mouseout",function(){
    btRespostasu.src = 'img/Botões/Cálculo/Igual.png';
});
//-----------------------------------------------------------------------------------------------
//função multiplicacao
function btmultiplicacao(){
    //referencia
    var multiplicacao = document.getElementById("multiplicacao");
    var subtracao = document.getElementById("subtracao");
    var soma = document.getElementById("soma");
    var divisao = document.getElementById("divisao");

    //saída
    if (multiplicacao.style.display === "none"){
        multiplicacao.style.display = "block";
        subtracao.style.display = "none";
        soma.style.display = "none";
        divisao.style.display = "none";
    }else{
        multiplicacao.style.display = "none";
    }
}
//referencia botão
var inMultiplicacao = document.getElementById("inMultiplicacao");
inMultiplicacao.addEventListener("click",btmultiplicacao);
//hoverMultiplicação
//referencia
var btMultiplicacaoO = document.getElementById("inMultiplicacao");
//associar bt com evento e função
btMultiplicacaoO.addEventListener("mouseover",function(){
    btMultiplicacaoO.src = 'img/Botões/Cálculo/multiplicaçãoEscuro.png';
});
btMultiplicacaoO.addEventListener("mouseout",function(){
    btMultiplicacaoO.src = 'img/Botões/Cálculo/Multiplicação.png';
});
/*---------------------------------------------------------------*/
//MULTIPLICAÇÃO
//aleatório
var ranNum1m = Math.floor(Math.random() * (10 - 2) + 2);
var ranNum2m = Math.floor(Math.random() * 10);
//referencia
var num1m = document.getElementById("num1m");
var num2m = document.getElementById("num2m");
//out
num1m.src = imagens[ranNum1m];
num2m.src = imagens[ranNum2m];
//função
function multiplicacao(){
    //referencia
    var inRespostam = document.getElementById("inRespostam");
    var outRespostam = document.getElementById("outRespostam");
    //entrada
    var resposta = inRespostam.value;
    var num1m = Number(ranNum1m);
    var num2m = Number(ranNum2m);
    //calculo
    var tabuada = num1m * num2m;
    //saída
    if (tabuada == resposta){
        outRespostam.textContent = "Certo, o valor é: " + tabuada;
    }else{
        outRespostam.textContent = "Errado, o valor é: " + tabuada;
    }
}
//referencia botão
var btRespostam = document.getElementById("btRespostam");
//associar o botão com ação clicar e executar função
btRespostam.addEventListener("click",multiplicacao);

//--//
//BTN REFRESH
//referencia btn
var btRecarregarM = document.getElementById("refreshM");
//associar
btRecarregarM.addEventListener("click",function(){
    location.reload();
});
//--//

//mudar cor
btRespostam.addEventListener("mouseover",function(){
    btRespostam.src = 'img/Botões/Cálculo/igualEscuro.png';
});
btRespostam.addEventListener("mouseout",function(){
    btRespostam.src = 'img/Botões/Cálculo/Igual.png';
});
//-----------------------------------------------------------------------------------------------------
//função divisão
function btdivisao(){
    //referencia
    var divisao = document.getElementById("divisao");
    var subtracao = document.getElementById("subtracao");
    var soma = document.getElementById("soma");
    var multiplicacao = document.getElementById("multiplicacao");

    //saída
    if (divisao.style.display === "none"){
        divisao.style.display = "block";
        subtracao.style.display = "none";
        soma.style.display = "none";
        multiplicacao.style.display = "none";
    }else{
        divisao.style.display = "none";
    }
}
//referencia botão
var inDivisao = document.getElementById("inDivisao");
inDivisao.addEventListener("click",btdivisao);
//hoverdivisão
//referencia
var btDivisaoO = document.getElementById("inDivisao");
//associar bt com evento e função
btDivisaoO.addEventListener("mouseover",function(){
    btDivisaoO.src = 'img/Botões/Cálculo/divisaoEscuro.png';
});
btDivisaoO.addEventListener("mouseout",function(){
    btDivisaoO.src = 'img/Botões/Cálculo/Divisão.png';
});
/*---------------------------------------------------------------------------------------------------------------*/
//DIVISÃO
//Aleatório
var ranNum1d = Math.floor(Math.random() * (21 - 10) + 10);
var ranNum2d = Math.floor(Math.random() * 10);
//Desmenbrar o número
var dNumP1d = Math.floor(ranNum1d / 10);
var dNumS1d = ranNum1d % 10;
//Referência
var numP1d = document.getElementById("numP1d");
var numS1d = document.getElementById("numS1d");
var num2d = document.getElementById("num2d");
//out
numP1d.src = imagens[dNumP1d];
numS1d.src = imagens[dNumS1d];
num2d.src = imagens[ranNum2d];
//função
function divisao(){
    //referencia
    var inRespostad = document.getElementById("inRespostad");
    var inRespostamod = document.getElementById("inRespostamod");
    var outRespostad = document.getElementById("outRespostad");
    var outRespostamod = document.getElementById("outRespostamod");
    //entrada
    var resposta = inRespostad.value;
    var respostamod = inRespostamod.value;
    var num1d = Number(ranNum1d);
    var num2d = Number(ranNum2d);
    //calculo
    var tabuada = Math.floor(num1d / num2d);
    var mod = num1d % num2d;
    //saída
    if (tabuada == resposta){
        outRespostad.textContent = "Certo, o valor é: " + tabuada;
    }else{
        outRespostad.textContent = "Errado, o valor é: " + tabuada;
    }
    if (mod == respostamod){
        outRespostamod.textContent = "Certo, o resto é: " + mod;
    }else{
        outRespostamod.textContent = "Errado, o resto é: " + mod;
    }
}
//referencia botão
var btRespostad = document.getElementById("btRespostad");
//associar o botão com ação clicar e executar função
btRespostad.addEventListener("click",divisao);

//--//
//BTN REFRESH
//referencia btn
var btRecarregarD = document.getElementById("refreshD");
//associar
btRecarregarD.addEventListener("click",function(){
    location.reload();
});
//--//

//mudar cor
btRespostad.addEventListener("mouseover",function(){
    btRespostad.src = 'img/Botões/Cálculo/igualEscuro.png';
});
btRespostad.addEventListener("mouseout",function(){
    btRespostad.src = 'img/Botões/Cálculo/Igual.png';
});