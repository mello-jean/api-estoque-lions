import Movimentacao from "../models/movimentacao.model.js";

async function cadastrar(movimentacao) {
    return await Movimentacao.create(movimentacao);
}

async function listar() {
    return await Movimentacao.find();
}

async function listarPorId(id) {
    return await Movimentacao.findById(id);
}

const MovimentacaoRepository = {
    cadastrar,
    listar,
    listarPorId
};

export default MovimentacaoRepository;