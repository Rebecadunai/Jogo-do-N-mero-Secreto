let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
  responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate: 1.2});
}

function mensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha entre 1 a 10');
}

function verificarChute() {
  let chute = parseInt(document.querySelector('input').value);
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'ACERTOUUUU!!!!!!!!');
        let palavraTentativa = tentativas > 1 ? 'tentativas':'tentativa'
        let mensagemTentativa = `Voce acertou o numero secreto com ${tentativas} ${palavraTentativa}`
        exibirTextoNaTela('p',mensagemTentativa );
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else if (chute > numeroSecreto){
        exibirTextoNaTela('p', 'Numero secreto é menor');

    } else{
        exibirTextoNaTela('p', 'numero secreto é maior');
    }
    tentativas++;
    limparCampo(); // funçao adicionada aqui...
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = [];
}

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
} else { 
    listaDeNumerosSorteados.push(numeroEscolhido);
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido;
}
}

function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = ''; //digite apenas aspas
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);//alterado disabled aqui
}

reiniciarJogo();