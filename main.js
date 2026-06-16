const API_URL = "https://6749a7d255ad32cda479af08.mockapi.io/api/materiais";

// ─── SPRINT 1: Listar e Cadastrar ────────────────────────────────────────────

async function listarMateriais() {
  const tbody = document.getElementById("lista-materiais");
  tbody.innerHTML = '<tr><td colspan="5" class="empty">Carregando...</td></tr>';

  try {
    const res = await fetch(API_URL);
    const materiais = await res.json();

    if (materiais.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty">Nenhum material cadastrado.</td></tr>';
      return;
    }

    tbody.innerHTML = materiais
      .map(
        (m) => `
      <tr>
        <td>${m.id}</td>
        <td>${m.nome}</td>
        <td>${m.quantidade}</td>
        <td>
          <input type="number" id="input-retirada" min="1" placeholder="Qtd" style="width:70px" data-id="${m.id}" />
          <button class="btn-baixar" data-id="${m.id}" data-estoque="${m.quantidade}">Baixar</button>
        </td>
        <td>
          <button class="btn-excluir" data-id="${m.id}">Excluir</button>
        </td>
      </tr>`
      )
      .join("");

    // Adiciona eventos aos botões após renderizar
    document.querySelectorAll(".btn-baixar").forEach((btn) => {
      btn.addEventListener("click", handleBaixar);
    });

    document.querySelectorAll(".btn-excluir").forEach((btn) => {
      btn.addEventListener("click", handleExcluir);
    });
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty">Erro ao carregar materiais.</td></tr>';
    console.error(err);
  }
}

document.getElementById("btn-cadastrar").addEventListener("click", async () => {
  const nome = document.getElementById("input-nome").value.trim();
  const quantidade = parseInt(document.getElementById("input-quantidade").value);
  const status = document.getElementById("status");

  if (!nome || isNaN(quantidade) || quantidade < 0) {
    status.textContent = "⚠️ Preencha o nome e uma quantidade válida (≥ 0).";
    status.className = "erro";
    return;
  }

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, quantidade }),
    });

    status.textContent = `✅ Material "${nome}" cadastrado com sucesso!`;
    status.className = "sucesso";
    document.getElementById("input-nome").value = "";
    document.getElementById("input-quantidade").value = "";
    listarMateriais();
  } catch (err) {
    status.textContent = "❌ Erro ao cadastrar material.";
    status.className = "erro";
    console.error(err);
  }
});

// ─── SPRINT 2: Validação, Baixa (PUT) e Exclusão (DELETE) ───────────────────

/**
 * Valida se a operação de retirada é permitida.
 * @param {number} estoqueAtual - Quantidade atual em estoque.
 * @param {number} quantidadeRetirada - Quantidade que se deseja retirar.
 * @returns {boolean} true se válido, false se inválido.
 */
function validarRetirada(estoqueAtual, quantidadeRetirada) {
  if (quantidadeRetirada <= 0) return false;
  if (quantidadeRetirada > estoqueAtual) return false;
  return true;
}

async function handleBaixar(e) {
  const btn = e.currentTarget;
  const id = btn.dataset.id;
  const estoqueAtual = parseInt(btn.dataset.estoque);

  // Pega o input de retirada da mesma linha do botão
  const inputRetirada = btn.previousElementSibling;
  const quantidadeRetirada = parseInt(inputRetirada.value);

  if (!validarRetirada(estoqueAtual, quantidadeRetirada)) {
    alert(
      `⚠️ Quantidade inválida!\n` +
        `Estoque atual: ${estoqueAtual}\n` +
        `Você tentou retirar: ${quantidadeRetirada}\n` +
        `A quantidade deve ser entre 1 e ${estoqueAtual}.`
    );
    return;
  }

  const novaQuantidade = estoqueAtual - quantidadeRetirada;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantidade: novaQuantidade }),
    });

    listarMateriais();
  } catch (err) {
    alert("❌ Erro ao realizar a baixa de estoque.");
    console.error(err);
  }
}

async function handleExcluir(e) {
  const id = e.currentTarget.dataset.id;

  if (!confirm("Tem certeza que deseja excluir este material?")) return;

  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    listarMateriais();
  } catch (err) {
    alert("❌ Erro ao excluir material.");
    console.error(err);
  }
}

// ─── Inicialização ────────────────────────────────────────────────────────────
listarMateriais();
