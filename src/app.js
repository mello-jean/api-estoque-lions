import express from "express";

import tratarErro from "./middlewares/erro.middleware.js";
import { criarErro } from "./utils/criarErro.js";
import UsuarioService from "./services/usuario.service.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Bem vindo a API-ESTOQUE-LIONS!");
});

app.get("/teste-erro", (req, res) => {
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



app.use(tratarErro);

export default app;