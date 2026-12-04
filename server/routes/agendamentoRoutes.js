// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO AGENDAMENTO
const agendamentoControllers = require("../controllers/agendamentoControllers.js")

// MOSTRA A PÁGINA DE LISTAR AGENDAMENTOS ORDENADOS POR DATA
router.get("/listar", agendamentoControllers.listar)
router.get("/", agendamentoControllers.listar)

// ROTA PARA ATUALIZAR A DATA DO AGENDAMENTO
router.post("/editar/:id", agendamentoControllers.editarData)

// EXPORTAR O ROUTER
module.exports = router