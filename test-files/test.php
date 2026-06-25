<?php
$pageTitle = "Página de Teste PHP Dinâmica";
$imageUrl = "assets/logo.png";
$buttonText = "teste"; // Botão vazio, gerando erro de acessibilidade
?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <!-- <title><?php echo $pageTitle; ?></title> -->
    <title><?php echo $pageTitle ?? 'Página sem título'; ?></title>
</head>

<body>
    <header>
        <!-- Erro: Imagem dinâmica sem atributo ALT -->
        <div class="logo">
            <!-- <img src="<?php echo $imageUrl; ?>"> -->
            <img src="<?php echo $imageUrl; ?>" alt="Descrição da imagem">
        </div>
    </header>

    <main>
        <h1>Formulário de Feedback</h1>
        <form action="process.php" method="POST">
            <div>
                <!-- Erro: Input sem label associada -->
                <input type="text" id="feedback-input" name="<?php echo 'feedback_text'; ?>" placeholder="Deixe seu feedback...">
            </div>

            <!-- Erro: Botão vazio (texto dinâmico vazio) -->
            <button type="submit"><?php echo $buttonText; ?></button>
        </form>
    </main>
</body>

</html>