require('dotenv').config();

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const conexao = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'bd_dsapi'
});

conexao.connect((erro) => {
    if (erro) {
        console.log(erro);
        return;
    }

    console.log('Banco conectado!');
});

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API funcionando'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

app.get('/categorias', (req, res) => {
    const sql = 'SELECT * FROM categorias';

    conexao.query(sql, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
});


app.post('/categorias', (req, res) => {
    const { nome } = req.body;

    const sql = 'INSERT INTO categorias (nome) VALUES (?)';

    conexao.query(sql, [nome], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json({
            mensagem: 'Categoria Cadastrada',
            id: resultado.insertId
        });
    });
});

app.put('/categorias/:id', (req, res) => {
    const { id } = req.params;
    const { nome } = req.body;

    conexao.query(
        'UPDATE categorias SET nome = ? WHERE id = ?',
        [nome, id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Categoria Atualizada'
            });
        }
    );
});

app.delete('/categorias/:id', (req, res) => {
    const { id } = req.params;

    conexao.query(
        'DELETE FROM categorias WHERE id = ?',
        [id],
        (erro, resultado) => {
            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Categoria Excluída'
            });
        }
    );
});

app.get('/produtos', (req, res) => {
    const sql = `
        SELECT
            produtos.id,
            produtos.nome,
            produtos.preco,
            produtos.quantidade,
            categorias.nome AS categoria
        FROM produtos
        INNER JOIN categorias
            ON produtos.categoria_id = categorias.id
    `;

    conexao.query(sql, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
});

app.post('/produtos', (req, res) => {

    const {
        nome,
        preco,
        quantidade,
        categoria_id
    } = req.body;

    const sql = `
        INSERT INTO produtos
        (nome, preco, quantidade, categoria_id)
        VALUES (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, preco, quantidade, categoria_id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Produto cadastrado',
                id: resultado.insertId
            });
        }
    );
});

app.put('/produtos/:id', (req, res) => {

    const { id } = req.params;

    const {
        nome,
        preco,
        quantidade,
        categoria_id
    } = req.body;

    const sql = `
        UPDATE produtos
        SET
            nome = ?,
            preco = ?,
            quantidade = ?,
            categoria_id = ?
        WHERE id = ?
    `;

    conexao.query(
        sql,
        [nome, preco, quantidade, categoria_id, id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Produto atualizado'
            });
        }
    );
});

app.delete('/produtos/:id', (req, res) => {

    const { id } = req.params;

    conexao.query(
        'DELETE FROM produtos WHERE id = ?',
        [id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Produto excluído'
            });
        }
    );
});

app.get('/cidades', (req, res) => {

    conexao.query(
        'SELECT * FROM cidades',
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json(resultado);
        }
    );
});

app.post('/cidades', (req, res) => {

    const { nome } = req.body;

    conexao.query(
        'INSERT INTO cidades (nome) VALUES (?)',
        [nome],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cidade cadastrada',
                id: resultado.insertId
            });
        }
    );
});

app.put('/cidades/:id', (req, res) => {

    const { id } = req.params;
    const { nome } = req.body;

    conexao.query(
        'UPDATE cidades SET nome = ? WHERE id = ?',
        [nome, id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cidade atualizada'
            });
        }
    );
});

app.delete('/cidades/:id', (req, res) => {

    const { id } = req.params;

    conexao.query(
        'DELETE FROM cidades WHERE id = ?',
        [id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cidade excluída'
            });
        }
    );
});

app.get('/clientes', (req, res) => {

    const sql = `
        SELECT
            clientes.id,
            clientes.nome,
            clientes.altura,
            clientes.nascimento,
            cidades.nome AS cidade
        FROM clientes
        INNER JOIN cidades
            ON clientes.cidade_id = cidades.id
    `;

    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
});

app.post('/clientes', (req, res) => {

    const {
        nome,
        altura,
        nascimento,
        cidade_id
    } = req.body;

    const sql = `
        INSERT INTO clientes
        (nome, altura, nascimento, cidade_id)
        VALUES (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, altura, nascimento, cidade_id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cliente cadastrado',
                id: resultado.insertId
            });
        }
    );
});

app.put('/clientes/:id', (req, res) => {

    const { id } = req.params;

    const {
        nome,
        altura,
        nascimento,
        cidade_id
    } = req.body;

    const sql = `
        UPDATE clientes
        SET
            nome = ?,
            altura = ?,
            nascimento = ?,
            cidade_id = ?
        WHERE id = ?
    `;

    conexao.query(
        sql,
        [nome, altura, nascimento, cidade_id, id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cliente atualizado'
            });
        }
    );
});

app.delete('/clientes/:id', (req, res) => {

    const { id } = req.params;

    conexao.query(
        'DELETE FROM clientes WHERE id = ?',
        [id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Cliente excluído'
            });
        }
    );
});

app.get('/pedidos', (req, res) => {

    const sql = `
        SELECT
            pedidos.id,
            pedidos.horario,
            pedidos.endereco,
            clientes.nome AS cliente
        FROM pedidos
        INNER JOIN clientes
            ON pedidos.cliente_id = clientes.id
    `;

    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
});

app.post('/pedidos', (req, res) => {

    const {
        endereco,
        cliente_id
    } = req.body;

    const sql = `
        INSERT INTO pedidos
        (horario, endereco, cliente_id)
        VALUES (NOW(), ?, ?)
    `;

    conexao.query(
        sql,
        [endereco, cliente_id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Pedido realizado',
                id: resultado.insertId
            });
        }
    );
});

app.put('/pedidos/:id', (req, res) => {

    const { id } = req.params;

    const {
        endereco,
        cliente_id
    } = req.body;

    const sql = `
        UPDATE pedidos
        SET
            endereco = ?,
            cliente_id = ?
        WHERE id = ?
    `;

    conexao.query(
        sql,
        [endereco, cliente_id, id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Pedido atualizado'
            });
        }
    );
});

app.delete('/pedidos/:id', (req, res) => {

    const { id } = req.params;

    conexao.query(
        'DELETE FROM pedidos WHERE id = ?',
        [id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Pedido excluído'
            });
        }
    );
});

app.get('/pedidos_produtos', (req, res) => {

    const sql = `
        SELECT
            pp.pedido_id,
            pp.produto_id,
            produtos.nome AS produto,
            pp.preco,
            pp.quantidade
        FROM pedidos_produtos pp
        INNER JOIN produtos
            ON pp.produto_id = produtos.id
    `;

    conexao.query(sql, (erro, resultado) => {

        if (erro) {
            return res.status(500).json(erro);
        }

        res.json(resultado);
    });
});

app.post('/pedidos_produtos', (req, res) => {

    const {
        pedido_id,
        produto_id,
        preco,
        quantidade
    } = req.body;

    const sql = `
        INSERT INTO pedidos_produtos
        (pedido_id, produto_id, preco, quantidade)
        VALUES (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [pedido_id, produto_id, preco, quantidade],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Produto adicionado ao pedido'
            });
        }
    );
});

app.put('/pedidos_produtos/:pedido_id/:produto_id', (req, res) => {

    const { pedido_id, produto_id } = req.params;

    const {
        preco,
        quantidade
    } = req.body;

    const sql = `
        UPDATE pedidos_produtos
        SET
            preco = ?,
            quantidade = ?
        WHERE pedido_id = ?
        AND produto_id = ?
    `;

    conexao.query(
        sql,
        [preco, quantidade, pedido_id, produto_id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Item do pedido atualizado'
            });
        }
    );
});

app.delete('/pedidos_produtos/:pedido_id/:produto_id', (req, res) => {

    const { pedido_id, produto_id } = req.params;

    const sql = `
        DELETE FROM pedidos_produtos
        WHERE pedido_id = ?
        AND produto_id = ?
    `;

    conexao.query(
        sql,
        [pedido_id, produto_id],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json(erro);
            }

            res.json({
                mensagem: 'Item removido do pedido'
            });
        }
    );
});
