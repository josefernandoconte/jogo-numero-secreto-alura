let listaDeNumerosSorteados = []
let n = 10;
let tentativa = 1;
let chute = 0;
limparCampo()

function mensagemInicial(){
    exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p',`Escolha um número entre 1 e ${n}`);
    document.getElementById('reiniciar').setAttribute('disabled',true);
}

mensagemInicial()

function gerarNumeroSecreto(){
    let numeroEscolhido = parseInt(Math.random()*n)+1;
    if(listaDeNumerosSorteados.length == n){
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroSecreto();
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido
    }
} 
numeroSecreto = gerarNumeroSecreto()
console.log(numeroSecreto);

function exibirTextoNaTela(tag,frase){
    let campo = document.querySelector(`${tag}`);
    campo.innerHTML = frase;
}


function verificarChute(){
    let chute = document.querySelector('input').value
    let palavraTentativa = tentativa == 1? 'tentativa' : 'tentativas';
    if (chute == numeroSecreto){
        exibirTextoNaTela('p',`Parabéns você acertou o número secreto em ${tentativa} ${palavraTentativa}!`);
        document.getElementById('reiniciar').removeAttribute('disabled')
    } else {if(chute < numeroSecreto){
            exibirTextoNaTela('p',`Você errou! O número secreto é maior que ${chute}.`);
            limparCampo()
    }else {exibirTextoNaTela('p',`Você errou! O número secreto é menor que ${chute}.`);
          limparCampo();}
    }
    tentativa++;
}

function limparCampo(){
    campo = document.querySelector('input')
    campo.value = ''
    
}

function reiniciarJogo(){
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled',true);
    mensagemInicial();
    numeroSecreto = gerarNumeroSecreto();
    tentativa = 1;
    console.log(numeroSecreto)
    console.log(listaDeNumerosSorteados)
}


/*

*/
