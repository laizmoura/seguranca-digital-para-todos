const perguntas = [
  {
    pergunta: "Um número novo no WhatsApp diz ser seu filho, trocou de celular e pede um Pix urgente. O que você faz?",
    opcoes: [
      "Faço o Pix rápido para ajudar",
      "Ligo para o número antigo dele e confirmo antes",
      "Peço o código que chegou por SMS"
    ],
    correta: 1,
    explicacao: "Correto é confirmar por outro caminho. Esse é o golpe do Pix com número novo."
  },
  {
    pergunta: "Chegou um código por SMS e alguém pede esse código para 'confirmar sua conta'. O que você faz?",
    opcoes: [
      "Não passo o código para ninguém",
      "Passo, porque a pessoa disse ser do suporte",
      "Passo só os três primeiros números"
    ],
    correta: 0,
    explicacao: "Código de verificação é só seu. Quem pede esse código pode estar clonando seu WhatsApp."
  },
  {
    pergunta: "Uma mensagem diz que você ganhou um prêmio e precisa clicar num link agora. Qual é a atitude mais segura?",
    opcoes: [
      "Clicar antes que o prêmio acabe",
      "Responder pedindo mais informações",
      "Não clicar e procurar o site ou aplicativo oficial"
    ],
    correta: 2,
    explicacao: "Prêmio com urgência e link é sinal clássico de golpe. Procure sempre o canal oficial."
  },
  {
    pergunta: "Alguém liga dizendo ser do banco e pede sua senha para cancelar uma compra. O que você faz?",
    opcoes: [
      "Desligo e ligo para o número oficial atrás do cartão",
      "Passo a senha para cancelar logo",
      "Instalo o aplicativo que a pessoa indicar"
    ],
    correta: 0,
    explicacao: "Banco não pede senha por telefone. Desligue e use o número oficial do cartão."
  },
  {
    pergunta: "Antes de confirmar um Pix, qual conferência é mais importante?",
    opcoes: [
      "Se a foto do perfil é bonita",
      "O nome completo de quem vai receber",
      "Se a pessoa está online"
    ],
    correta: 1,
    explicacao: "Confira sempre o nome de quem vai receber antes de confirmar o Pix."
  }
];

let atual = 0;
let acertos = 0;
const caixa = document.getElementById("quiz-box");
const progresso = document.getElementById("quiz-progresso");

function mostrarPergunta() {
  if (atual >= perguntas.length) {
    caixa.innerHTML = "";
    const titulo = document.createElement("h3");
    titulo.textContent = "Quiz concluído!";
    const texto = document.createElement("p");
    texto.textContent = `Você acertou ${acertos} de ${perguntas.length} perguntas.`;
    const dica = document.createElement("p");
    dica.textContent = "Lembre-se da regra de ouro: pediu dinheiro, código ou senha com urgência? Pare e confirme por outro caminho.";
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Fazer o quiz novamente";
    botao.addEventListener("click", () => { atual = 0; acertos = 0; mostrarPergunta(); });
    caixa.append(titulo, texto, dica, botao);
    progresso.textContent = "";
    return;
  }

  const item = perguntas[atual];
  caixa.innerHTML = "";
  progresso.textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;

  const titulo = document.createElement("h3");
  titulo.textContent = item.pergunta;
  caixa.appendChild(titulo);

  const opcoes = document.createElement("div");
  opcoes.className = "quiz-opcoes";

  item.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => responder(indice));
    opcoes.appendChild(botao);
  });

  caixa.appendChild(opcoes);
}

function responder(indice) {
  const item = perguntas[atual];
  const acertou = indice === item.correta;
  if (acertou) acertos += 1;

  caixa.querySelectorAll("button").forEach((botao) => { botao.disabled = true; });

  const feedback = document.createElement("p");
  feedback.className = "feedback";
  feedback.textContent = `${acertou ? "Você acertou!" : "Não foi dessa vez."} ${item.explicacao}`;
  caixa.appendChild(feedback);

  const proxima = document.createElement("button");
  proxima.type = "button";
  proxima.textContent = atual === perguntas.length - 1 ? "Ver meu resultado" : "Próxima pergunta";
  proxima.addEventListener("click", () => { atual += 1; mostrarPergunta(); });
  caixa.appendChild(proxima);
  proxima.focus();
}

mostrarPergunta();

let tamanhoFonte = 20;
const raiz = document.documentElement;
document.getElementById("aumentar-fonte").addEventListener("click", () => {
  tamanhoFonte = Math.min(28, tamanhoFonte + 2);
  raiz.style.setProperty("--fonte-base", `${tamanhoFonte}px`);
});
document.getElementById("diminuir-fonte").addEventListener("click", () => {
  tamanhoFonte = Math.max(16, tamanhoFonte - 2);
  raiz.style.setProperty("--fonte-base", `${tamanhoFonte}px`);
});
const botaoContraste = document.getElementById("alto-contraste");
botaoContraste.addEventListener("click", () => {
  const ativo = document.body.classList.toggle("alto-contraste");
  botaoContraste.setAttribute("aria-pressed", String(ativo));
});
