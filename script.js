class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = notaFinal;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} - ${this.curso} - Nota: ${this.notaFinal}`;
  }
}

const alunos = [];
let editandoIndex = null;

// Seletores
const form = document.getElementById("formAluno");
const tabela = document.querySelector("#tabelaAlunos tbody");
const saidaRelatorio = document.getElementById("saidaRelatorio");

// Renderizar tabela
function renderizarTabela() {
  tabela.innerHTML = "";
  alunos.forEach((aluno, index) => {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${aluno.nome}</td>
      <td>${aluno.idade}</td>
      <td>${aluno.curso}</td>
      <td>${aluno.notaFinal}</td>
      <td>${aluno.isAprovado() ? "✅" : "❌"}</td>
      <td>
        <button class="editar" data-index="${index}">Editar</button>
        <button class="excluir" data-index="${index}">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

// Cadastrar ou editar
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const idade = parseInt(document.getElementById("idade").value);
  const curso = document.getElementById("curso").value;
  const notaFinal = parseFloat(document.getElementById("notaFinal").value);

  if (editandoIndex !== null) {
    alunos[editandoIndex] = new Aluno(nome, idade, curso, notaFinal);
    alert("Aluno editado com sucesso!");
    editandoIndex = null;
  } else {
    const novoAluno = new Aluno(nome, idade, curso, notaFinal);
    alunos.push(novoAluno);
    alert("Aluno cadastrado com sucesso!");
  }

  form.reset();
  renderizarTabela();
});

// Editar e excluir com arrow functions e eventos
tabela.addEventListener("click", (e) => {
  if (e.target.classList.contains("editar")) {
    const index = e.target.dataset.index;
    const aluno = alunos[index];
    document.getElementById("nome").value = aluno.nome;
    document.getElementById("idade").value = aluno.idade;
    document.getElementById("curso").value = aluno.curso;
    document.getElementById("notaFinal").value = aluno.notaFinal;
    editandoIndex = index;
  } else if (e.target.classList.contains("excluir")) {
    const index = e.target.dataset.index;
    alunos.splice(index, 1);
    alert("Aluno excluído com sucesso!");
    renderizarTabela();
  }
});

// Relatórios
document.getElementById("btnAprovados").addEventListener("click", () => {
  const aprovados = alunos.filter((a) => a.isAprovado());
  saidaRelatorio.textContent = aprovados.length
    ? aprovados.map((a) => a.toString()).join("\n")
    : "Nenhum aluno aprovado.";
});

document.getElementById("btnMediaNotas").addEventListener("click", () => {
  const media =
    alunos.reduce((acc, a) => acc + a.notaFinal, 0) / alunos.length || 0;
  saidaRelatorio.textContent = `Média das notas: ${media.toFixed(2)}`;
});

document.getElementById("btnMediaIdades").addEventListener("click", () => {
  const media =
    alunos.reduce((acc, a) => acc + a.idade, 0) / alunos.length || 0;
  saidaRelatorio.textContent = `Média das idades: ${media.toFixed(1)}`;
});

document.getElementById("btnAlfabetica").addEventListener("click", () => {
  const nomes = alunos.map((a) => a.nome).sort();
  saidaRelatorio.textContent = nomes.join("\n");
});

document.getElementById("btnQtdCurso").addEventListener("click", () => {
  const qtd = {};
  alunos.forEach((a) => {
    qtd[a.curso] = (qtd[a.curso] || 0) + 1;
  });
  saidaRelatorio.textContent = Object.entries(qtd)
    .map(([curso, q]) => `${curso}: ${q}`)
    .join("\n");
});
