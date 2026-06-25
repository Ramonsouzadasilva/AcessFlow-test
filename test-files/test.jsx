import React from 'react';

export function UserProfile({ user }) {
  return (
    <div className="user-profile">
      {/* Erro: Imagem sem alt */}
      <img src={user.avatar} className="avatar" />
      
      <h2>{user.name}</h2>
      
      {/* Erro: Botão interativo sem texto ou aria-label */}
      <button className="like-btn" onClick={() => console.log('liked!')}></button>
      
      <div className="contact-form">
        <h3>Mande uma mensagem</h3>
        {/* Erro: Input de formulário sem label vinculada */}
        <input type="email" placeholder="Seu email" name="user_email" />
        
        {/* Erro: iframe sem título descritivo */}
        <iframe src="https://maps.google.com/embed"></iframe>
      </div>
    </div>
  );
}
