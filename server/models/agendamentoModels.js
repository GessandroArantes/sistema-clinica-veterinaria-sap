// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // READ (ORDENADO POR DATA E HORA COM DADOS DE TUTOR E PET)
    listarAgendamentos: async () => {
        const sql = `SELECT 
                        a.id_agendamento,
                        DATE_FORMAT(a.data_agendamento, '%Y-%m-%d') AS data_iso,
                        DATE_FORMAT(a.data_agendamento, '%d/%m/%Y') AS data_formatada,
                        a.hora_agendamento,
                        a.servico,
                        t.nome AS nome_tutor, t.telefone AS telefone_tutor, t.email AS email_tutor,
                        p.nome AS nome_pet, p.especie, p.raca, p.idade
                     FROM tb_agendamentos a
                     INNER JOIN tb_tutores t ON a.id_tutor = t.id_tutor
                     INNER JOIN tb_pets p ON a.id_pet = p.id_pet
                     ORDER BY a.data_agendamento ASC, a.hora_agendamento ASC`

        const [linhas] = await db.execute(sql)
        return linhas
    },

    // UPDATE (ATUALIZAR DATA DO AGENDAMENTO)
    atualizarData: async (id, data_agendamento) => {
        const sql = `UPDATE tb_agendamentos
                     SET data_agendamento = ?
                     WHERE id_agendamento = ?`

        const [resultado] = await db.execute(sql, [data_agendamento, id])
        return resultado.affectedRows
    }
}