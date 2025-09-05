const perguntas = [
  { pergunta: "Quem é o criador do Minecraft?", opcoes: ["Notch", "Steve Jobs", "Bill Gates"], resposta: "Notch" },
  { pergunta: "Qual é a capital do Brasil?", opcoes: ["Rio de Janeiro", "Brasília", "São Paulo"], resposta: "Brasília" },
  { pergunta: "Qual herói é da Marvel?", opcoes: ["Batman", "Homem-Aranha", "Superman"], resposta: "Homem-Aranha" }
];

let pontos = 0;
const quizDiv = document.getElementById("quiz");

perguntas.forEach((q, i) => {
  let bloco = document.createElement("div");
  bloco.innerHTML = `<h3>${q.pergunta}</h3>`;
  q.opcoes.forEach(op => {
    bloco.innerHTML += `<input type='radio' name='p${i}' value='${op}'> ${op}<br>`;
  });
  quizDiv.appendChild(bloco);
});

function mostrarResultado() {
  pontos = 0;
  perguntas.forEach((q, i) => {
    let escolhido = document.querySelector(`input[name='p${i}']:checked`);
    if (escolhido && escolhido.value === q.resposta) pontos++;
  });
  document.getElementById("resultado").innerText = `Você acertou ${pontos} de ${perguntas.length}!`;
}
