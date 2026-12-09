import mongoose, { Types } from "mongoose";

const movimentacaoSchema = new mongoose.Schema(
    {
        produtoId: {
            type: Types.ObjectId,
            required: true,
            ref: 'Produto'
        },
        usuarioId: {
            type: Types.ObjectId,
            required: true,
            ref: 'Usuario'
        },
        tipo: {
            type: String,
            enum: ['ENTRADA', 'SAIDA'],
            required: true,
            uppercase: true,
            trim: true
        },
        quantidade: {
            type: Number,
            required: true,
            min: 1
        }
    },
    { timestamps: true }
);

const Movimentacao = mongoose.model("Movimentacao", movimentacaoSchema);
export default Movimentacao;