const express = require('express');
const app = express();
const port = 3000;

// Configura o EJS como view engine
app.set('view engine', 'ejs');

// Middleware para decodificar dados de formulários (URL-encoded)
app.use(express.urlencoded({ extended: true }));

// Rota GET / : Exibe o formulário e o resultado (se houver)
app.get('/', (req, res) => {
    // Captura o resultado da URL, se existir
    const { resultado } = req.query;
    
    // Renderiza a view index.ejs passando o resultado
    res.render('index', { resultado: resultado || null });
});

// Rota POST / : Recebe os dados, calcula a autonomia e redireciona
app.post('/', (req, res) => {
    const consumo = parseFloat(req.body.consumo);
    const energia = parseFloat(req.body.energia);

    // Validação simples para evitar campos vazios ou calculos com NaN
    if (!isNaN(consumo) && !isNaN(energia)) {
        // Fórmula: Distância máxima = Consumo × Energia disponível
        const distanciaMaxima = consumo * energia;
        
        // Redireciona para a rota GET enviando o resultado como parâmetro na URL
        return res.redirect(`/?resultado=${distanciaMaxima}`);
    }

    // Se houver erro ou dados inválidos, apenas recarrega a página
    res.redirect('/');
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});