// IMPORTAÇÃO DO MODEL
const agendamentoModels = require("../models/agendamentoModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // READ (ORDENADO POR DATA E HORA)
    listar: async (req, res) => {
        try {
            // EXECUTA O MODEL
            const listaAgendamentos = await agendamentoModels.listarAgendamentos()

            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL MANDOU
            res.render("agendamentos/listar", { listaAgendamentos })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao listar os agendamentos" })
        }
    },

    // ATUALIZAR DATA DO AGENDAMENTO
    editarData: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // COLETA A NOVA DATA DO BODY DA REQUISIÇÃO
            const { data_agendamento } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await agendamentoModels.atualizarData(idDaUrl, data_agendamento)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE AGENDAMENTOS
            res.redirect("/agendamentos")
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao atualizar a data do agendamento" })
        }
    }
}