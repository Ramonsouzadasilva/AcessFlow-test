import React from 'react';

export function UserProfile({ user }) {
  return (
    <div className="user-profile">
      {/* Imagem com alt devidamente especificado */}
      <img src={user.avatar} className="avatar" alt={`Foto de perfil de ${user.name}`} />
      
      <h2>{user.name}</h2>
      
      {/* Botão com conteúdo de texto descritivo */}
      <button className="like-btn" onClick={() => console.log('liked!')}>
        Curtir Perfil
      </button>
      
      <div className="contact-form">
        <h3>Mande uma mensagem</h3>
        {/* Input com label associado corretamente usando htmlFor */}
        <label htmlFor="user_email">Endereço de E-mail:</label>
        <input type="email" id="user_email" placeholder="Seu email" name="user_email" />
        
        {/* iframe com título descritivo */}
        <iframe src="https://maps.google.com/embed" title="Mapa de localização do endereço do usuário"></iframe>
      </div>
    </div>
  );
}
