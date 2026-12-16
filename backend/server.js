const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { json } = require('stream/consumers');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'data', 'empreendimentos.json');

app.get('/empreendimentos', (req, res) => {
    try {
        const conteudoArquivo = fs.readFileSync(DATA_PATH, 'utf-8');
        const empreendimentos = JSON.parse(conteudoArquivo);
        res.status(200).json(empreendimentos);
    }
    catch(erro) {
        console.error('Detalhe do erro:', erro.message);
        res.status(500).json({mensagem: 'Erro ao ler os empreendimentos.'});
    }
});

app.post('/empreendimentos', (req, res) => {
    try {
        //1. Ler a lista atual do arquivo
        const conteudoAtual = fs.readFileSync(DATA_PATH, 'utf-8');
        const empreendimentos = JSON.parse(conteudoAtual);

        //2. Pega os dados enviados no corpo da requisição
        const {nome, categoria, descricao, horario, endereco, tipoContato, tipoValor} = req.body;

        //3. Validando se as variáveis essenciais vieram preenchidas
        if(!nome || !categoria || !descricao) {
            return res.status(400).json({mensagem: 'Nome, categoria e descrição são obrigatórios.'});
        }

        //4. Montando um novo objeto com ID automático
        const novoEmpreendimento = {
            id: String(empreendimentos.length + 1),
            nome,
            categoria,
            descricao,
            horario: horario || 'Não informado',
            endereco: endereco || 'Não informado',
            tipoContato: tipoContato || 'Não possui',
            tipoValor: tipoValor || 'Não possui'
        };

        //5. Add na lista e sobrescreve o arquivo Json formatado
        empreendimentos.push(novoEmpreendimento);
        fs.writeFileSync(DATA_PATH, JSON.stringify(empreendimentos, null, 2));

        //6. Devolve o status 201 (created)
        res.status(201).json(novoEmpreendimento);
    }catch (erro) {
        console.error('Erro ao salvar. ', erro.message);
        res.status(500).json({mensagem: 'Erro ao cadastrar o empreendimento.'});
    }
})


const PORT = 3000;
app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:${PORT}');
});