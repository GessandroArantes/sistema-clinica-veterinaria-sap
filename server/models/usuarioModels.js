// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // LOGIN    
    login: async (email, senha) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL 
        const sql = `SELECT * FROM tb_usuarios
                     WHERE email = ? AND senha = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [email, senha])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0] || null
    }
}