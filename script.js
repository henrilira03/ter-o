// ---------------------------
// Troca de seções (menu)
// ---------------------------
function mostrarSecao(id) {
  document.querySelectorAll('.secao').forEach(s => s.classList.remove('ativa'));
  const el = document.getElementById(id);
  if (el) el.classList.add('ativa');
  // rolar ao topo da área de conteúdo (opcional)
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------------------------
// Carrinho
// ---------------------------
let carrinho = [];
const contador = document.getElementById('cart-count');
const listaCarrinho = document.getElementById('lista-carrinho');
const totalEl = document.getElementById('total');
const carrinhoDetalhes = document.getElementById('carrinho-detalhes');

// abre / fecha carrinho
function toggleCarrinho() {
  carrinhoDetalhes.classList.toggle('ativo');
}

// fechar carrinho com a seta
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'voltar-carrinho') {
    carrinhoDetalhes.classList.remove('ativo');
  }
});

// função utilitária para parsear preço do texto "R$ 25.00"
function parsePreco(text) {
  const apenas = text.replace(/[^0-9,.\-]/g, '').replace(',', '.');
  const v = parseFloat(apenas);
  return isNaN(v) ? 0 : v;
}

// adicionar eventos aos botões de comprar (se houver novos cards, chamar initAddButtons novamente)
function initAddButtons() {
  document.querySelectorAll('.add-to-btn').forEach(btn => {
    // evitar duplicar handlers
    btn.removeEventListener('click', btn.__handler__);
    const handler = (e) => {
      const card = e.target.closest('.card');
      const nome = card.querySelector('h3').innerText.trim();
      const preco = parsePreco(card.querySelector('.price').innerText);
      carrinho.push({ nome, preco });
      atualizarCarrinho();
      // feedback rápido
      e.target.innerText = 'Adicionado ✓';
      setTimeout(()=> e.target.innerText = 'Comprar', 900);
    };
    btn.__handler__ = handler;
    btn.addEventListener('click', handler);
  });
}

// atualizar lista do carrinho
function atualizarCarrinho() {
  listaCarrinho.innerHTML = '';
  let total = 0;
  carrinho.forEach((item, idx) => {
    total += item.preco;
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.nome} - R$ ${item.preco.toFixed(2)}</span>
                    <button class="remover-item" data-index="${idx}" aria-label="Remover item">❌</button>`;
    listaCarrinho.appendChild(li);
  });
  totalEl.innerText = total.toFixed(2);
  contador.innerText = carrinho.length;

  // remover item
  document.querySelectorAll('.remover-item').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.index);
      carrinho.splice(i, 1);
      atualizarCarrinho();
    };
  });
}

// limpar carrinho
document.getElementById('limpar-carrinho').addEventListener('click', () => {
  carrinho = [];
  atualizarCarrinho();
});

// finalizar no WhatsApp
document.getElementById('finalizar-whatsapp').addEventListener('click', () => {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }
  let msg = '🛍️ Pedido - Terços e Criações de Geovana Luiza\n';
  let total = 0;
  carrinho.forEach(it => {
    msg += 'R$ 25,00\n';
    total += it.preco;
  });
  msg += 'Obrigada!';
  window.open(`https://wa.me/556193511006?text=${encodeURIComponent(msg)}`, '_blank');
});

// inicializações e filtros
document.addEventListener('DOMContentLoaded', () => {
  initAddButtons();
  atualizarCarrinho();

  // busca simples
  const buscar = document.getElementById('buscar');
  buscar && buscar.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    document.querySelectorAll('#grade-produtos .card').forEach(card => {
      const nome = card.querySelector('h3').innerText.toLowerCase();
      card.style.display = nome.includes(termo) ? '' : 'none';
    });
  });

  // filtro por cor
  const filtroCor = document.getElementById('filtro-cor');
  filtroCor && filtroCor.addEventListener('change', (e) => {
    const v = e.target.value;
    document.querySelectorAll('#grade-produtos .card').forEach(card => {
      if (!v || card.dataset.cor === v) card.style.display = '';
      else card.style.display = 'none';
    });
  });
});
// Função que mostra apenas a seção clicada
function mostrarSecao(id) {
  const secoes = document.querySelectorAll('.secao');
  secoes.forEach(secao => secao.classList.remove('ativa'));

  const secaoAtiva = document.getElementById(id);
  if (secaoAtiva) {
    secaoAtiva.classList.add('ativa');
    window.scrollTo({ top: 0, behavior: 'smooth' }); // sobe a página
  }

}
