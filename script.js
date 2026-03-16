let contador = 0;

const valor = document.getElementById("valor");
const botaoIncrementar = document.getElementById("incrementar");
const botaoDecrementar = document.getElementById("decrementar");
const botaoReset = document.getElementById("reset");
const historico = document.getElementById("historico");

botaoIncrementar.addEventListener("click", () => {
	contador++
	valor.textContent=contador
	const div = document.createElement("div");
	div.textContent = contador;
    div.className = "historico-item";
	historico.appendChild(div)
})

botaoDecrementar.addEventListener("click", () => {
	contador--
	valor.textContent=contador
	const div = document.createElement("div");
	div.textContent = contador;
    div.className = "historico-item";
	historico.appendChild(div)
})

botaoReset.addEventListener("click", () => {
  contador = 0;
	valor.textContent = contador;
  historico.innerHTML = "";
});

function atualizarInterface() {
  valor.textContent = contador;
}

function adicionarHistorico() {
  const div = document.createElement("div");
  div.textContent = contador;
  div.className = "historico-item";
  historico.appendChild(div);
}

atualizarInterface()