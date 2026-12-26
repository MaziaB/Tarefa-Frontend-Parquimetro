class Parquimetro {
  constructor() {
    this.tabela = [
      { minutos: 120, preco: 3.0 },
      { minutos: 90, preco: 2.5 },
      { minutos: 60, preco: 2.0 },
      { minutos: 30, preco: 1.5 },
    ];
    this.valorMinimo = 1.5;
  }

  calcularTempo(valor) {
    return this.tabela.find((item) => valor >= item.preco) || null;
  }

  calcularTroco(valor, faixa) {
    if (!faixa) {
      return 0;
    }
    return Number((valor - faixa.preco).toFixed(2));
  }

  processarPagamento(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor <= 0) {
      throw new Error("Informe um valor numérico válido maior que zero.");
    }

    if (valor < this.valorMinimo) {
      throw new Error("Valor insuficiente. O valor mínimo é R$ 1,50.");
    }

    const faixa = this.calcularTempo(valor);
    const troco = this.calcularTroco(valor, faixa);

    return {
      minutos: faixa.minutos,
      troco,
    };
  }
}

const parquimetro = new Parquimetro();
const form = document.getElementById("parquimetro-form");
const input = document.getElementById("valor-input");
const resultadoEl = document.getElementById("resultado");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resultadoEl.classList.remove("erro", "sucesso");

  try {
    const valor = parseFloat(input.value.replace(",", "."));
    const res = parquimetro.processarPagamento(valor);

    resultadoEl.classList.add("sucesso");
    resultadoEl.innerHTML = `
      <p><strong>Tempo de permanência:</strong> ${res.minutos} minutos</p>
      <p><strong>Troco:</strong> ${formatarMoeda(res.troco)}</p>
    `;
  } catch (erro) {
    resultadoEl.classList.add("erro");
    resultadoEl.textContent = erro.message;
  }
});