const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    opcoes: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
    resposta: 1
  },
  {
    pergunta: "Quem descobriu o Brasil?",
    opcoes: ["Pedro Álvares Cabral", "Dom Pedro I", "Tiradentes", "Santos Dumont"],
    resposta: 0
  },
  {
    pergunta: "Qual o maior planeta do sistema solar?",
    opcoes: ["Terra", "Júpiter", "Marte", "Saturno"],
    resposta: 1
  },
  {
    pergunta: "Quanto é 9 x 9?",
    opcoes: ["81", "72", "99", "89"],
    resposta: 0
  },
  {
    pergunta: "Qual é o elemento químico representado por 'O'?",
    opcoes: ["Ouro", "Oxigênio", "Ósmio", "Olíbio"],
    resposta: 1
  }
];

let indiceAtual = 0;
let premio = 0;
const premios = [1000, 5000, 10000, 50000, 100000];

function iniciarJogo() {
  document.getElementById('tela-inicial').classList.add('hidden');
  document.getElementById('jogo').classList.remove('hidden');
  indiceAtual = 0;
  premio = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  const pergunta = perguntas[indiceAtual];
  document.getElementById('pergunta-titulo').textContent = pergunta.pergunta;

  const opcoesEl = document.getElementById('opcoes');
  opcoesEl.innerHTML = '';

  pergunta.opcoes.forEach((opcao, index) => {
    const li = document.createElement('li');
    const botao = document.createElement('button');
    botao.textContent = opcao;
    botao.onclick = () => verificarResposta(index);
    li.appendChild(botao);
    opcoesEl.appendChild(li);
  });

  document.getElementById('mensagem').textContent = '';
  document.getElementById('proxima').classList.add('hidden');
}

function verificarResposta(indiceEscolhido) {
  const pergunta = perguntas[indiceAtual];

  if (indiceEscolhido === pergunta.resposta) {
    premio = premios[indiceAtual];
    document.getElementById('mensagem').textContent = "Acertou!";
    document.getElementById('mensagem').style.color = "lime";
    document.getElementById('premio').textContent = `Prêmio: R$ ${premio.toLocaleString()}`;
    document.getElementById('proxima').classList.remove('hidden');
  } else {
    document.getElementById('mensagem').textContent = "Errou! Fim de jogo!";
    document.getElementById('mensagem').style.color = "red";
    setTimeout(fimDeJogo, 2000);
  }

  // Desativa os botões
  document.querySelectorAll('#opcoes button').forEach(btn => {
    btn.disabled = true;
  });
}

function proximaPergunta() {
  indiceAtual++;
  if (indiceAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    fimDeJogo(true);
  }
}

function fimDeJogo(completou = false) {
  document.getElementById('jogo').classList.add('hidden');
  document.getElementById('fim-jogo').classList.remove('hidden');
  const texto = completou
    ? `Parabéns! Você ganhou o prêmio máximo de R$ ${premio.toLocaleString()}!`
    : `Você ganhou R$ ${premio.toLocaleString()}.`;

  document.getElementById('resultado-final').textContent = texto;
}

function reiniciarJogo() {
  document.getElementById('fim-jogo').classList.add('hidden');
  document.getElementById('tela-inicial').classList.remove('hidden');
}
