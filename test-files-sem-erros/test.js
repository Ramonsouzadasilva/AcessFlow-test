// Arquivo de teste de JS Puro com HTML dinâmico acessível
console.log('Inicializando aplicação...');

function renderUserCard(user) {
  const card = document.createElement('div');
  card.className = 'user-card';

  // HTML dinâmico perfeitamente acessível:
  // - Imagem com ALT descritivo
  // - Link com texto explicativo
  card.innerHTML = `
        <div class="avatar-container">
            <img src="${user.avatarUrl}" class="avatar-img" alt="Foto de perfil de ${user.name}">
        </div>
        <div class="user-details">
            <h3>${user.name}</h3>
            <p>Acesse o perfil completo:</p>
            <a href="/perfil/${user.id}" class="profile-link">Ver perfil de ${user.name}</a>
        </div>
    `;
  return card;
}

// Outro exemplo acessível com aspas simples (input com label associado e botão com texto)
const modalHtml =
  '<div class="modal"><label for="modal-search-input">Pesquisar no site:</label><input type="text" id="modal-search-input"><button class="close-btn">Fechar modal</button></div>';
document.body.innerHTML += modalHtml;
