// IMPORTANDO AS CONFIGURAÇÕES DO BANCO E MÓDULO DE CRIPTOGRAFIA
const db = require("../config/db.js")
const crypto = require("crypto")

// FUNÇÃO AUXILIAR PARA CRIPTOGRAFAR CPF E SENHA EM SHA-256
function criptografar(texto) {
    return crypto.createHash("sha256").update(String(texto)).digest("hex")
}

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CREATE
    criarTutor: async (nome, cpf, telefone, email, senha) => {
        const cpfHash = criptografar(cpf)
        const senhaHash = criptografar(senha)

        const sql = `INSERT INTO tb_tutores (nome, cpf, telefone, email, senha)
                     VALUES (?, ?, ?, ?, ?)`

        const [resultado] = await db.execute(sql, [nome, cpfHash, telefone, email, senhaHash])
        return resultado.insertId
    },

    // READ (COM FILTRO DE BUSCA)
    listarTutores: async (busca = "") => {
        let sql = `SELECT id_tutor, nome, cpf, telefone, email FROM tb_tutores`
        let params = []

        if (busca.trim() !== "") {
            sql += ` WHERE nome LIKE ? OR email LIKE ? OR telefone LIKE ?`
            const termo = `%${busca}%`
            params = [termo, termo, termo]
        }

        sql += ` ORDER BY nome ASC`

        const [linhas] = await db.execute(sql, params)
        return linhas
    },

    // BUSCAR POR ID
    buscarPorId: async (id) => {
        const sql = `SELECT id_tutor, nome, cpf, telefone, email FROM tb_tutores WHERE id_tutor = ?`
        const [resultado] = await db.execute(sql, [id])
        return resultado[0]
    },

    // UPDATE
    atualizarTutor: async (id, nome, cpf, telefone, email, senha) => {
        if (cpf && senha) {
            const sql = `UPDATE tb_tutores
                         SET nome = ?, cpf = ?, telefone = ?, email = ?, senha = ?
                         WHERE id_tutor = ?`
            const [resultado] = await db.execute(sql, [nome, criptografar(cpf), telefone, email, criptografar(senha), id])
            return resultado.affectedRows
        } else {
            const sql = `UPDATE tb_tutores
                         SET nome = ?, telefone = ?, email = ?
                         WHERE id_tutor = ?`
            const [resultado] = await db.execute(sql, [nome, telefone, email, id])
            return resultado.affectedRows
        }
    },

    // DELETE
    deletarTutor: async (id) => {
        const sql = `DELETE FROM tb_tutores WHERE id_tutor = ?`
        const [resultado] = await db.execute(sql, [id])
        return resultado.affectedRows
    }
}