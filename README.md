# 🛒 API de Pedidos e Produtos

API REST para cadastro de **categorias, produtos, cidades, clientes e pedidos**, com os itens de cada pedido. Desenvolvida na disciplina de Desenvolvimento de Serviços e APIs.

## 🛠️ Tecnologias

- Node.js
- Express 5
- MySQL (driver `mysql2`)
- CORS e dotenv

## 🗃️ Modelo de dados

```text
categorias 1──N produtos
cidades    1──N clientes 1──N pedidos
pedidos    N──N produtos   (tabela pedidos_produtos, com preço e quantidade)
```

O script completo está em [`banco.sql`](banco.sql).

## 🚀 Como rodar

Pré-requisitos: Node.js 18+ e MySQL.

```bash
# 1. Clone o repositório
git clone https://github.com/NathanCastiglio/api-pedidos-produtos.git
cd api-pedidos-produtos

# 2. Instale as dependências
npm install

# 3. Crie o banco e as tabelas
mysql -u root -p < banco.sql

# 4. Crie o arquivo .env a partir do exemplo e coloque a senha do seu MySQL
cp .env.example .env

# 5. Inicie a API
npm run dev
```

A API sobe em `http://localhost:3000`.

## 📡 Endpoints

| Recurso | Listar / Criar | Atualizar / Excluir |
|---|---|---|
| Categorias | `GET` `POST` `/categorias` | `PUT` `DELETE` `/categorias/:id` |
| Produtos | `GET` `POST` `/produtos` | `PUT` `DELETE` `/produtos/:id` |
| Cidades | `GET` `POST` `/cidades` | `PUT` `DELETE` `/cidades/:id` |
| Clientes | `GET` `POST` `/clientes` | `PUT` `DELETE` `/clientes/:id` |
| Pedidos | `GET` `POST` `/pedidos` | `PUT` `DELETE` `/pedidos/:id` |
| Itens do pedido | `GET` `POST` `/pedidos_produtos` | `PUT` `DELETE` `/pedidos_produtos/:pedido_id/:produto_id` |

### Exemplos de corpo (JSON)

```json
// POST /produtos
{ "nome": "Teclado", "preco": 149.90, "quantidade": 10, "categoria_id": 1 }

// POST /clientes
{ "nome": "Maria", "altura": 1.65, "nascimento": "2000-05-10", "cidade_id": 1 }

// POST /pedidos  (o horário é preenchido automaticamente)
{ "endereco": "Rua das Flores, 100", "cliente_id": 1 }

// POST /pedidos_produtos
{ "pedido_id": 1, "produto_id": 1, "preco": 149.90, "quantidade": 2 }
```

## 👤 Autor

**Nathan Castiglio** · [GitHub](https://github.com/NathanCastiglio)
