// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO PET
const petControllers = require("../controllers/petControllers.js")

// MOSTRA A PÁGINA DE CRIAR PET
router.get("/cadastrar", petControllers.renderizarCadastrar)

// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", petControllers.criar)

// MOSTRA A PÁGINA DE LISTAR PETS
router.get("/listar", petControllers.listar)
router.get("/", petControllers.listar)

// EXPORTAR O ROUTER
module.exports = router