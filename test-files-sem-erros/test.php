<?php
$tituloPagina = "Página PHP Acessível";
$nomeUsuario = "João da Silva";
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title><?php echo $tituloPagina; ?></title>
</head>
<body>
  <header>
    <h1>Página Dinâmica PHP sem Erros WCAG</h1>
  </header>

  <main>
    <p>Bem-vindo, <?php echo htmlspecialchars($nomeUsuario); ?>!</p>

    <!-- Imagem com texto alternativo dinâmico acessível -->
    <img src="avatar.jpg" alt="Foto de perfil de <?php echo htmlspecialchars($nomeUsuario); ?>">

    <form action="salvar.php" method="POST">
      <!-- Label e Input corretamente associados -->
      <label for="comentario">Deixe seu comentário:</label>
      <textarea id="comentario" name="comentario" rows="4" cols="50" required></textarea>

      <!-- Botão com texto descritivo -->
      <button type="submit">Enviar Comentário</button>
    </form>
  </main>
</body>
</html>
