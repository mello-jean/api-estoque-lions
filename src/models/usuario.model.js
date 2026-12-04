import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, "O nome é obrigatório."],
            trim: true,
            minlength: [3, "O nome deve ter pelo menos 3 caracteres."]
        },
        email: {
            type: String,
            required: [true, "O email é obrigatório"],
            unique: true,
            trim: true,
            lowercase: true
        },
        senhaHash: {
            type: String,
            required: [true, "A senha é obrigatória."],
            // select: false
        }
    },
    { 
        timestamps: true
    }
);

const Usuario = mongoose.model("Usuario", UsuarioSchema);
export default Usuario;