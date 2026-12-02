// ====== EDITE AQUI: tudo o que é pessoal fica neste bloco ======
const CONFIG = {
  // Data em que vocês começaram (ano-mês-diaTHH:MM:SS)
  inicio: "2024-01-01T00:00:00",

  motivos: [
    { pt: "Você é a minha felicidade.", zh: "你是我的幸福。" },
    { pt: "Com você, todos os dias são especiais.", zh: "和你在一起，每一天都很特别。" },
    { pt: "Obrigado por entrar na minha vida.", zh: "谢谢你来到我的生命里。" },
    { pt: "Seja no Brasil ou na China, meu coração é seu.", zh: "无论在巴西还是在中国，我的心都属于你。" },
    // Adicione os seus motivos de verdade aqui, por exemplo:
    // { pt: "Seu sorriso ilumina meu dia.", zh: "你的笑容照亮我的每一天。" },
  ],

  carta: [
    "Lucy, escrevi este site para dizer, de um jeito diferente, o quanto eu te amo.",
    "Você deixou seu país para viver aqui, e mesmo assim faz tudo parecer lar. Eu admiro a sua coragem, a sua força e o seu jeito único de ver o mundo.",
    "Troque este texto pela sua carta de verdade. Escreva do coração: lembranças de vocês, o que você sente e o que sonha para o futuro.",
    "Eu te amo. 我爱你。",
  ],
};
// ================================================================

const $ = (id) => document.getElementById(id);

// Motivos
CONFIG.motivos.forEach((m) => {
  const li = document.createElement("li");
  li.textContent = m.pt;
  if (m.zh) {
    const zh = document.createElement("span");
    zh.className = "zh-line";
    zh.textContent = m.zh;
    li.appendChild(zh);
  }
  $("motivos").appendChild(li);
});

// Carta
CONFIG.carta.forEach((texto) => {
  const p = document.createElement("p");
  p.textContent = texto;
  $("carta").appendChild(p);
});

$("carta-btn").addEventListener("click", () => {
  const aberta = !$("carta").hidden;
  $("carta").hidden = aberta;
  $("carta-btn").setAttribute("aria-expanded", String(!aberta));
  $("carta-btn").textContent = aberta ? "Abrir minha carta 💌" : "Fechar a carta";
});

// Contador
function atualizar() {
  const inicio = new Date(CONFIG.inicio).getTime();
  const diff = Math.max(0, Date.now() - inicio);
  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor((diff % 86400000) / 3600000);
  const min = Math.floor((diff % 3600000) / 60000);
  const seg = Math.floor((diff % 60000) / 1000);
  const itens = [[dias, "dias"], [horas, "horas"], [min, "min"], [seg, "seg"]];
  $("contador").innerHTML = itens
    .map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`)
    .join("");
}
atualizar();
setInterval(atualizar, 1000);

// Corações
$("coracoes").addEventListener("click", () => {
  const emojis = ["❤️", "💖", "💕", "🌸", "🧧"];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = `${Math.random() * 95}vw`;
    h.style.fontSize = `${1.2 + Math.random() * 1.8}rem`;
    h.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4000);
  }
});
