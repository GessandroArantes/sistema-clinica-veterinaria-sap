// IMPORTAÇÃO DOS MODELS
const petModels = require("../models/petModels.js")
const tutorModels = require("../models/tutorModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // RENDERIZAR CADASTRAR (CARREGA OS TUTORES PARA ASSOCIAR AO PET)
    renderizarCadastrar: async (req, res) => {
        try {
            const listaTutores = await tutorModels.listarTutores("")
            res.render("pets/cadastrar", { listaTutores })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao carregar formulário de pets" })
        }
    },

    // CREATE
    criar: async (req, res) => {
        try {
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, especie, raca, idade, id_tutor } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.criarPet(nome, especie, raca, idade, id_tutor)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE PETS
            res.redirect("/pets")
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao cadastrar o pet" })
        }
    },

    // READ
    listar: async (req, res) => {
        try {
            // EXECUTA O MODEL
            const listaPets = await petModels.listarPets()

            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL MANDOU
            res.render("pets/listar", { listaPets })
        } 
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao listar os pets" })
        }
    }
}