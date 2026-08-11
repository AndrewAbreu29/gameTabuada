//************************SOMA****************************

//Brilhar botão
//referencia bt
var inSoma = document.getElementById("inSoma");
//associar
inSoma.addEventListener("mouseover",function(){
    inSoma.src = 'img/Botões/Cálculo/maisEscuro.png';
});
//Apagar botão
//referencia bt
var inSoma = document.getElementById("inSoma");
//associar
inSoma.addEventListener("mouseout",function(){
    inSoma.src = 'img/Botões/Cálculo/Mais.png';
});

//Apertar o botão de soma
//function
function btSoma(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //processo
    if (soma.style.display == "none"){
        soma.style.display = "block";
        subtracao.style.display = "none";
        multiplicacao.style.display = "none";
        divisao.style.display = "none";
    }else{
        soma.style.display = "none";
    }
}
//Referencia de número
var inSoma = document.getElementById("inSoma");
//Associar
inSoma.addEventListener("click",btSoma);

//Função
function tabuadaS(){
    //referencia
    var inSomaT = document.getElementById("inSomaT");
    var outSomaT = document.getElementById("outSomaT");
    //entrada
    var numero = parseInt(inSomaT.value);
    //validação
    if (numero == "" || isNaN(numero)){
        alert("Número inválido, tente novamente.");
        inSoma.focus();
        return;
    }
    //operacao
    var resultado = "";
    for(i = 1;i <= 10;i++){
        var Soma = numero + i;
        resultado = resultado + numero + " + " + i + " = " + Soma + "\n";
    }
    //saida
    outSomaT.textContent = resultado;
}
//referencia btn
var btSomaT = document.getElementById("btSomaT");
//associar
btSomaT.addEventListener("click",tabuadaS);

//************************SUBTRAÇÃO****************************

//Brilhar botão
//referencia bt
var inSubtracao = document.getElementById("inSubtracao");
//associar
inSubtracao.addEventListener("mouseover",function(){
    inSubtracao.src = 'img/Botões/Cálculo/menosEscuro.png';
});
//Apagar botão
//referencia bt
var inSubtracao = document.getElementById("inSubtracao");
//associar
inSubtracao.addEventListener("mouseout",function(){
    inSubtracao.src = 'img/Botões/Cálculo/Menos.png';
});

//Apertar o botão de subtracao
//function
function btSubtracao(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //processo
    if (subtracao.style.display == "none"){
        subtracao.style.display = "block";
        soma.style.display = "none";
        multiplicacao.style.display = "none";
        divisao.style.display = "none";
    }else{
        subtracao.style.display = "none";
    }
}
//Referencia de número
var inSubtracao = document.getElementById("inSubtracao");
//Associar
inSubtracao.addEventListener("click",btSubtracao);

//Função
function tabuadaSu(){
    //referencia
    var inSubtracaoT = document.getElementById("inSubtracaoT");
    var outSubtracaoT = document.getElementById("outSubtracaoT");
    //entrada
    var numero = parseInt(inSubtracaoT.value);
    //validação
    if (numero == "" || isNaN(numero)){
        alert("Número inválido, tente novamente.");
        inSubtracaoT.focus();
        return;
    }
    //operacao
    var resultado = "";
    for(i = 1;i <= 10;i++){
        var Subtracao = numero - i;
        resultado = resultado + numero + " - " + i + " = " + Subtracao + "\n";
    }
    //saida
    outSubtracaoT.textContent = resultado;
}
//referencia btn
var btSubtracaoT = document.getElementById("btSubtracaoT");
//associar
btSubtracaoT.addEventListener("click",tabuadaSu);

//************************Multiplicacao****************************

//Brilhar botão
//referencia bt
var inMultiplicacao = document.getElementById("inMultiplicacao");
//associar
inMultiplicacao.addEventListener("mouseover",function(){
    inMultiplicacao.src = 'img/Botões/Cálculo/multiplicaçãoEscuro.png';
});
//Apagar botão
//referencia bt
var inMultiplicacao = document.getElementById("inMultiplicacao");
//associar
inMultiplicacao.addEventListener("mouseout",function(){
    inMultiplicacao.src = 'img/Botões/Cálculo/Multiplicação.png';
});

//Apertar o botão de multiplicacao
//function
function btMultiplicacao(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //processo
    if (multiplicacao.style.display == "none"){
        multiplicacao.style.display = "block";
        soma.style.display = "none";
        subtracao.style.display = "none";
        divisao.style.display = "none";
    }else{
        multiplicacao.style.display = "none";
    }
}
//Referencia de número
var inMultiplicacao = document.getElementById("inMultiplicacao");
//Associar
inMultiplicacao.addEventListener("click",btMultiplicacao);

//Função
function tabuadaM(){
    //referencia
    var inMultiplicacaoT = document.getElementById("inMultiplicacaoT");
    var outMultiplicacaoT = document.getElementById("outMultiplicacaoT");
    //entrada
    var numero = parseInt(inMultiplicacaoT.value);
    //validação
    if (numero == "" || isNaN(numero)){
        alert("Número inválido, tente novamente.");
        inMultiplicacaoT.focus();
        return;
    }
    //operacao
    var resultado = "";
    for(i = 1;i <= 10;i++){
        var Multiplicacao = numero * i;
        resultado = resultado + numero + " x " + i + " = " + Multiplicacao + "\n";
    }
    //saida
    outMultiplicacaoT.textContent = resultado;
}
//referencia btn
var btMultiplicacaoT = document.getElementById("btMultiplicacaoT");
//associar
btMultiplicacaoT.addEventListener("click",tabuadaM);

//************************Multiplicacao****************************

//Brilhar botão
//referencia bt
var inDivisao = document.getElementById("inDivisao");
//associar
inDivisao.addEventListener("mouseover",function(){
    inDivisao.src = 'img/Botões/Cálculo/divisaoEscuro.png';
});
//Apagar botão
//referencia bt
var inDivisao = document.getElementById("inDivisao");
//associar
inDivisao.addEventListener("mouseout",function(){
    inDivisao.src = 'img/Botões/Cálculo/Divisão.png';
});

//Apertar o botão de multiplicacao
//function
function btDivisao(){
    //referencia
    var soma = document.getElementById("soma");
    var subtracao = document.getElementById("subtracao");
    var multiplicacao = document.getElementById("multiplicacao");
    var divisao = document.getElementById("divisao");

    //processo
    if (divisao.style.display == "none"){
        divisao.style.display = "block";
        soma.style.display = "none";
        subtracao.style.display = "none";
        multiplicacao.style.display = "none";
    }else{
        multiplicacao.style.display = "none";
    }
}
//Referencia de número
var inDivisao = document.getElementById("inDivisao");
//Associar
inDivisao.addEventListener("click",btDivisao);

//Função
function tabuadaD(){
    //referencia
    var inDivisaoT = document.getElementById("inDivisaoT");
    var outDivisaoT = document.getElementById("outDivisaoT");
    //entrada
    var numero = parseInt(inDivisaoT.value);
    //validação
    if (numero == "" || isNaN(numero) || numero == 0){
        alert("Número inválido, tente novamente.");
        inDivisaoT.focus();
        return;
    }
    //operacao
    var resultado = "";
    var resto = "";
    for(i = 1;i <= 10;i++){
        var Divisao = numero / i;
        resultado = resultado + numero + " / " + i + " = " + Math.floor(Divisao) + "  Resto = " + (numero % i) + "\n";
    }
    //saida
    outDivisaoT.textContent = resultado;
}
//referencia btn
var btDivisaoT = document.getElementById("btDivisaoT");
//associar
btDivisaoT.addEventListener("click",tabuadaD);