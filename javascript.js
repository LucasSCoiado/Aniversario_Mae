const palavraSecreta = "JAVASCRIPT";
let letrasDescobertas = Array(palavraSecreta.length).fill("_");
let tentativas = 6;

function atualizarTela() {
  document.getElementById("palavra").innerText = letrasDescobertas.join(" ");
  document.getElementById("tentativas").innerText = tentativas;
}

function tentarLetra() {
  const input = document.getElementById("letraInput");
  const letra = input.value.toUpperCase();
  input.value = "";

  if (!letra || !/^[A-ZÇ]$/.test(letra)) return;

  let acertou = false;
  for (let i = 0; i < palavraSecreta.length; i++) {
    if (palavraSecreta[i] === letra) {
      letrasDescobertas[i] = letra;
      acertou = true;
    }
  }

  if (!acertou) {
    tentativas--;
  }

  atualizarTela();

  if (!letrasDescobertas.includes("_")) {
    alert("Parabéns, você venceu!");
  } else if (tentativas <= 0) {
    alert(`Fim de jogo! A palavra era ${palavraSecreta}`);
  }
}

atualizarTela();