
import UsuarioRepository from "../repositories/usuario.repository.js";
import { hashPassword } from "../utils/hash-password.js";

async function criarUsuario(dadosDoUsuario) {

    const senhaCriptografada = hashPassword(dadosDoUsuario.senha);

    const novoUsuario = {
        nome: dadosDoUsuario.nome,
        email: dadosDoUsuario.email,
        senhaHash: senhaCriptografada
    };

    return await UsuarioRepository.criar(novoUsuario);
}

const UsuarioService = {
    criarUsuario
};

export default UsuarioService;