import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import conectarBanco from './config/database.js';
await conectarBanco();

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`API-ESTOQUE-LIONS iniciada na porta ${port}`);
});