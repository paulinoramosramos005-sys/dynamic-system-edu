let todosMateriais = [];
let filtroTrimestre = 'todos';
let filtroDisciplina = 'todas';
let termoPesquisa = '';

async function carregarDados() {
  try {
    const resposta = await fetch('data/conteudos.json');
    const dados = await resposta.json();

    renderizarPrerequisitos(dados.prerequisitos);
    todosMateriais = dados.materiais;
    renderizarMateriais();
  } catch (erro) {
    console.error('Erro ao carregar data/conteudos.json:', erro);
  }
}

function renderizarPrerequisitos(lista) {
  const container = document.getElementById('prereq-grid');
  container.innerHTML = lista.map((item, index) => `
    <div class="card">
      <div>
        <div class="card-meta">
          <span class="badge-trim">PILAR 0${index + 1}</span>
          <span class="badge-disc">BASE</span>
        </div>
        <h3>${item.titulo}</h3>
        <p class="card-summary">${item.descricao}</p>
      </div>
      <div class="prereq-strip">
        <strong>Aplicação:</strong> ${item.exemplo}
      </div>
    </div>
  `).join('');
}

function renderizarMateriais() {
  const container = document.getElementById('cards-container');

  const filtrados = todosMateriais.filter(m => {
    const okTrim = filtroTrimestre === 'todos' || m.trimestre === filtroTrimestre;
    const okDisc = filtroDisciplina === 'todas' || m.disciplina === filtroDisciplina;
    const texto = `${m.titulo} ${m.resumo} ${m.prerequisito}`.toLowerCase();
    const okBusca = texto.includes(termoPesquisa.toLowerCase());
    return okTrim && okDisc && okBusca;
  });

  if (filtrados.length === 0) {
    container.innerHTML = '<p style="color:#52525B;">Nenhum conteúdo encontrado com esse filtro ou pesquisa.</p>';
    return;
  }

  container.innerHTML = filtrados.map(item => `
    <article class="card">
      <div>
        <div class="card-meta">
          <span class="badge-trim">${item.trimestre === '1T' ? '1º TRIMESTRE' : '2º TRIMESTRE'}</span>
          <span class="badge-disc">${item.disciplina}</span>
        </div>
        <h3>${item.titulo}</h3>
        <p class="card-summary">${item.resumo}</p>
        <div class="prereq-strip">
          <strong>Pré-requisito:</strong> ${item.prerequisito}
        </div>
        <div class="exercise-box">
          <strong>Exercício Modelo:</strong><br>${item.exercicio_exemplo}
        </div>
        <div id="sol-${item.id}" class="solution-drawer">
          <strong>Resolução Passo a Passo:</strong><br>${item.resolucao_passo_a_passo}
        </div>
      </div>
      <div class="card-footer">
        <button class="btn-card primary" onclick="alternarResolucao('${item.id}', this)">Ver Resolução</button>
        ${item.pdf_url && item.pdf_url !== '#' ? `<a href="${item.pdf_url}" target="_blank" class="btn-card">Baixar PDF</a>` : ''}
      </div>
    </article>
  `).join('');
}

function alternarResolucao(id, botao) {
  const box = document.getElementById(`sol-${id}`);
  const aberto = box.classList.toggle('open');
  botao.textContent = aberto ? 'Ocultar Resolução' : 'Ver Resolução';
}

document.querySelectorAll('#filter-trimestre .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#filter-trimestre .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filtroTrimestre = btn.dataset.trimestre;
    renderizarMateriais();
  });
});

document.querySelectorAll('#filter-disciplina .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#filter-disciplina .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filtroDisciplina = btn.dataset.disciplina;
    renderizarMateriais();
  });
});

document.getElementById('search-input').addEventListener('input', (e) => {
  termoPesquisa = e.target.value;
  renderizarMateriais();
});

document.addEventListener('DOMContentLoaded', carregarDados);
