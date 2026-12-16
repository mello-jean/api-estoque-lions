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

async function listarPorProduto(_produtoId) {
    return await Movimentacao.find({
        produtoId: _produtoId
    }).populate('produtoId', 'nome')
    .populate('usuarioId', 'nome');
}

const MovimentacaoRepository = {
    cadastrar,
    listar,
    listarPorId,
    listarPorProduto
};

export default MovimentacaoRepository;