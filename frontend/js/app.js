const API_URL = 'http://localhost:3000/empreendimentos';

// 1. Pegamos a referência da <section> onde os cards vão aparecer
const listaContainer = document.getElementById('lista-empreendimentos');

// Guardamos a lista completa em memória para facilitar os filtros depois
let todosEmpreendimentos = [];

// 2. Função assíncrona que busca os dados no seu Back-end
async function carregarEmpreendimentos() {
  try {
    const resposta = await fetch(API_URL);
    todosEmpreendimentos = await resposta.json();
    renderizarCards(todosEmpreendimentos);
  } catch (erro) {
    console.error('Erro ao buscar empreendimentos:', erro);
    listaContainer.innerHTML = '<p>Não foi possível carregar os negócios. Verifique se o servidor está rodando.</p>';
  }
}

// 3. Função que desenha os cards na tela a partir de uma lista
function renderizarCards(lista) {
  // Limpa a vitrine antes de desenhar
  listaContainer.innerHTML = '';

  if (lista.length === 0) {
    listaContainer.innerHTML = '<p>Nenhum empreendimento encontrado.</p>';
    return;
  }

  lista.forEach((item) => {
    // Monta o botão de contato conforme o tipo cadastrado
    let botaoContato = '<span class="sem-contato">Atendimento presencial no local</span>';

    if (item.tipoContato === 'Whatsapp' && item.tipoValor) {
      botaoContato = `<a href="https://wa.me/${item.tipoValor}" target="_blank" class="btn-contato">Chamar no WhatsApp</a>`;
    } else if (item.tipoContato === 'Instagram' && item.tipoValor) {
      // Remove o '@' caso o usuário tenha digitado, para montar a URL certa
      const userInsta = item.tipoValor.replace('@', '');
      botaoContato = `<a href="https://instagram.com/${userInsta}" target="_blank" class="btn-contato">Ver no Instagram</a>`;
    }

    // Cria o HTML do card usando Template String (crase ` `)
    const cardHTML = `
      <article class="card">
        <span class="badge-categoria">${item.categoria}</span>
        <h3>${item.nome}</h3>
        <p>${item.descricao}</p>
        <p><strong>Horário:</strong> ${item.horario}</p>
        <p><strong>Endereço:</strong> ${item.endereco}</p>
        ${botaoContato}
      </article>
    `;

    // Adiciona o card dentro da vitrine
    listaContainer.innerHTML += cardHTML;
  });
}

// 4. Inicia tudo assim que a página abre
carregarEmpreendimentos();