import express from "express";

import autenticar from "./middlewares/autenticacao.middleware.js";
import tratarErro from "./middlewares/erro.middleware.js";
import { criarErro } from "./utils/criarErro.js";
import AuthService from "./services/auth.service.js";
import UsuarioService from "./services/usuario.service.js";
import ProdutoService from "./services/produto.service.js";
import MovimentacaoService from "./services/movimentacao.service.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Bem vindo a API-ESTOQUE-LIONS!");
});

app.get("/teste-erro", autenticar, (req, res) => {
    throw criarErro("Teste de erro", 400);
});


// rotas de usuários
app.post("/usuario", async (req, res, next) => {
    try {
        const dados = req.body;

        const usuario = await UsuarioService.criarUsuario(dados);

        return res.status(201).json({ usuario });
    } catch (error) {
        return next(error);
    }
});

// rota de login
app.post("/login", async (req, res, next) => {
    try {
        const dados = req.body;

        const resultado = await AuthService.login(dados.email, dados.senha);

        return res.status(200).json(resultado);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

// rota de produtos
app.post("/produto", autenticar, async (req, res, next) => {
    try {
        const dados = req.body;

        const produto = await ProdutoService.cadastrar(dados);

        return res.status(201).json(produto);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

app.get("/produto", autenticar, async (req, res, next) => {
    try {
        const produtos = await ProdutoService.listar();
        
        return res.status(200).json(produtos);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

// rotas de movimentacao de produtos
app.post("/movimentacao", autenticar, async (req, res, next) => {
    try {
        const dados = req.body;
        const usuarioId = req.usuario.id;

        const movimentacao = await MovimentacaoService.cadastrar(dados, usuarioId);

        return res.status(201).json(movimentacao);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

app.get("/movimentacao/produto/:id", autenticar, async (req, res, next) => {
    try {
        const id = req.params.id;

        const movimentacoes = await MovimentacaoService.buscarMovimentacaoPorProduto(id);

        return res.status(200).json(movimentacoes);
    } catch (error) {
        console.error(error);
        return next(error);
    }
});

app.use(tratarErro);

export default app;