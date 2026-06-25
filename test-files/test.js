// Arquivo de teste de JS Puro com HTML dinâmico
console.log('Inicializando aplicação...');

function renderUserCard(user) {
  const card = document.createElement('div');
  card.className = 'user-card';

  // Erro de acessibilidade dentro de string literal/template:
  // - Imagem sem atributo ALT
  // - Link vazio sem conteúdo textual ou aria-label
  card.innerHTML = `
        <div class="avatar-container">
            <img src="${user.avatarUrl}" class="avatar-img alt="teste">
        </div>
        <div class="user-details">
            <h3>${user.name}</h3>
            <p>Acesse o perfil completo:</p>
            <a href="/perfil/${user.id}" class="profile-link"></a>
        </div>
    `;
  return card;
}

// Outro exemplo com aspas simples (erro de input sem label)
const modalHtml =
  '<div class="modal"><input type="text" id="modal-search-input"><button class="close-btn"></button></div>';
document.body.innerHTML += modalHtml;
