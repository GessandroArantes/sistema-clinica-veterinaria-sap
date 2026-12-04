// IMPORTAÇÃO DO MODEL
const tutorModels = require("../models/tutorModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CREATE
    criar: async (req, res) => {
        try {
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, cpf, telefone, email, senha } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL (CRIPTOGRAFA CPF E SENHA NO MODEL)
            await tutorModels.criarTutor(nome, cpf, telefone, email, senha)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE TUTORES
            res.redirect("/tutores")
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao criar o tutor" })
        }
    },

    // READ (COM SUPORTE À BUSCA POR TERMO)
    listar: async (req, res) => {
        try {
            const busca = req.query.busca || ""

            // EXECUTA O MODEL
            const listaTutores = await tutorModels.listarTutores(busca)

            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL MANDOU
            res.render("tutores/listar", { listaTutores, busca })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao listar os tutores" })
        }
    },

    // DELETE
    deletar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PRA ELE FAZER O SERVIÇO
            await tutorModels.deletarTutor(idDaUrl)

            // REDIRECIONA PRA LISTA DE TUTORES
            res.redirect("/tutores")
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao deletar o tutor" })
        }
    },

    // RENDERIZAR EDITAR
    renderizarEditar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // CHAMA O MODEL PARA COLETAR AS INFORMAÇÕES DO TUTOR
            const tutorEditado = await tutorModels.buscarPorId(idDaUrl)

            // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO TUTOR
            res.render("tutores/editar", { tutorEditado })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao buscar o tutor" })
        }
    },

    // EDITAR
    editar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, cpf, telefone, email, senha } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await tutorModels.atualizarTutor(idDaUrl, nome, cpf, telefone, email, senha)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE TUTORES
            res.redirect("/tutores")
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao editar o tutor" })
        }
    }
}