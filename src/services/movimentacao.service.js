import MovimentacaoRepository from "../repositories/movimentacao.repository.js";
import ProdutoRepository from "../repositories/produto.repository.js";

import { criarErro } from "../utils/criarErro.js";

async function cadastrar(dados, _usuarioId) {
    const produto = await ProdutoRepository.consultarPorId(dados.produtoId);

    if (!produto) {
        throw criarErro("Produto não cadastro", 404);
    }

    let novaQuantidade;

    if (dados.tipo === 'ENTRADA') {
        novaQuantidade = produto.quantidade + dados.quantidade;
    } else {
        novaQuantidade = produto.quantidade - dados.quantidade;
    }

    if (novaQuantidade < 0) {
        throw criarErro("Quantidade insuficiente no estoque.", 400);
    }

    const novaMovimentacao = {
        produtoId: dados.produtoId,
        usuarioId: _usuarioId,
        tipo: dados.tipo,
        quantidade: dados.quantidade
    };

    const movimentacao = await MovimentacaoRepository.cadastrar(novaMovimentacao);

    if (movimentacao) {
        // atualizar a quantidade do produto
        await ProdutoRepository.atualizarPorId(
            dados.produtoId,
            { quantidade: novaQuantidade }
        );
    }

    return movimentacao;
}

async function listar() {
    return await MovimentacaoRepository.listar();
}

async function buscarMovimentacaoPorProduto(produtoId) {

    const movimentacoes = await MovimentacaoRepository.listarPorProduto(produtoId);

    return movimentacoes;
}

const MovimentacaoService = {
    cadastrar,
    listar,
    buscarMovimentacaoPorProduto
};
export default MovimentacaoService;