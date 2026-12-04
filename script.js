const jogos = [
  {
    palavra: "MÃE",
    letrasDescobertas: [],
    tentativas: 6,
    letrasTentadas: new Set(),
    finalizado: false,
  },
  {
    palavra: "AMAMOS",
    letrasDescobertas: [],
    tentativas: 6,
    letrasTentadas: new Set(),
    finalizado: false,
  },
  {
    palavra: "VOCÊ",
    letrasDescobertas: [],
    tentativas: 6,
    letrasTentadas: new Set(),
    finalizado: false,
  },
];

for (const jogo of jogos) {
  jogo.letrasDescobertas = Array.from(jogo.palavra, () => "_");
}

function atualizarTela(indice) {
  const jogo = jogos[indice];

  document.getElementById(`palavra${indice}`).textContent =
    jogo.letrasDescobertas.join(" ");

  document.getElementById(`tentativas${indice}`).textContent = jogo.tentativas;

  if (jogo.finalizado) {
    document.getElementById(`letraInput${indice}`).disabled = true;
    document.getElementById(`tentarButton${indice}`).disabled = true;
  }
}

function tentarLetra(indice) {
  const jogo = jogos[indice];
  const input = document.getElementById(`letraInput${indice}`);

  const letras = Array.from(input.value.trim().toLocaleUpperCase("pt-BR"));

  input.value = "";

  if (jogo.finalizado || letras.length !== 1 || !/^\p{L}$/u.test(letras[0]))
    return;

  const letra = letras[0];

  if (jogo.letrasTentadas.has(letra)) return;

  jogo.letrasTentadas.add(letra);

  let acertou = false;

  Array.from(jogo.palavra).forEach((letraSecreta, posicao) => {
    if (letraSecreta === letra) {
      jogo.letrasDescobertas[posicao] = letra;
      acertou = true;
    }
  });

  if (!acertou) {
    jogo.tentativas--;
  }

  if (!jogo.letrasDescobertas.includes("_")) {
    jogo.finalizado = true;
  } else if (jogo.tentativas <= 0) {
    jogo.finalizado = true;
    alert(`Fim de jogo! A palavra era ${jogo.palavra}`);
  }

  atualizarTela(indice);

  // Avança somente quando todas as palavras foram descobertas.
  if (jogos.every((j) => !j.letrasDescobertas.includes("_"))) {
    setTimeout(() => {
      window.location.href = "paginaFinal.html";
    }, 3000);
  }
}

function tentarPalavraA() {
  tentarLetra(0);
}

function tentarPalavraB() {
  tentarLetra(1);
}

function tentarPalavraC() {
  tentarLetra(2);
}

jogos.forEach((_, indice) => atualizarTela(indice));

const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(
  (entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        obs.unobserve(entrada.target); // anima apenas uma vez
      }
    });
  },
  { threshold: 0.15 }, // dispara quando 15% do item aparece
);

elementos.forEach((el) => observador.observe(el));
