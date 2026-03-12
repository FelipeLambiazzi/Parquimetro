const inputValor = document.getElementById("valor");
const displayTempo = document.getElementById("tempo");
const resultadoTexto = document.getElementById("resultado-texto");
const botaoCalcular = document.getElementById("botaoCalcular");
const botaoLimpar = document.getElementById("botaoLimpar");

class Parquimetro {
  constructor() {
    this.valor = 0;
    this.tempo = 0;
    this.troco = 0;
    this.mensagem = "";
  }

  calcularTempo(valor) {
    this.valor = valor;

    if (valor < 1) {
      this.tempo = 0;
      this.troco = 0;
      this.mensagem = "Valor insuficiente para comprar tempo.";
    } else if (valor < 1.75) {
      this.tempo = 30;
      this.troco = valor - 1;
      this.mensagem =
        "Tempo comprado: 30 minutos e seu troco é R$ " + this.troco.toFixed(2);
    } else if (valor < 3) {
      this.tempo = 60;
      this.troco = valor - 1.75;
      this.mensagem =
        "Tempo comprado: 60 minutos e seu troco é R$ " + this.troco.toFixed(2);
    } else {
      this.tempo = 120;
      this.troco = valor - 3;
      this.mensagem =
        "Tempo comprado: 120 minutos e seu troco é R$ " + this.troco.toFixed(2);
    }
  }
}

const parquimetro = new Parquimetro();

botaoCalcular.addEventListener("click", () => {
  const valor = parseFloat(inputValor.value.replace(",", "."));

  if (isNaN(valor)) {
    resultadoTexto.textContent = "Digite um valor válido.";
    displayTempo.textContent = "00:00";
    return;
  }

  parquimetro.calcularTempo(valor);
  resultadoTexto.textContent = parquimetro.mensagem;

  if (parquimetro.tempo === 30) {
    displayTempo.textContent = "00:30";
  } else if (parquimetro.tempo === 60) {
    displayTempo.textContent = "01:00";
  } else if (parquimetro.tempo === 120) {
    displayTempo.textContent = "02:00";
  } else {
    displayTempo.textContent = "00:00";
  }
});

botaoLimpar.addEventListener("click", () => {
  inputValor.value = "";
  displayTempo.textContent = "00:00";
  resultadoTexto.textContent = "Insira um valor para calcular o tempo e o troco.";
});