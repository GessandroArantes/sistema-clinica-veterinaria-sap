// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CREATE
    criarPet: async (nome, especie, raca, idade, id_tutor) => {
        const sql = `INSERT INTO tb_pets (nome, especie, raca, idade, id_tutor)
                     VALUES (?, ?, ?, ?, ?)`

        const [resultado] = await db.execute(sql, [nome, especie, raca, idade, id_tutor])
        return resultado.insertId
    },

    // READ (TRAZENDO O NOME DO TUTOR VIA INNER JOIN)
    listarPets: async () => {
        const sql = `SELECT p.*, t.nome AS nome_tutor
                     FROM tb_pets p
                     INNER JOIN tb_tutores t ON p.id_tutor = t.id_tutor
                     ORDER BY p.nome ASC`

        const [linhas] = await db.execute(sql)
        return linhas
    }
}