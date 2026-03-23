// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const coisasController = require('../Controllers/coisasControllers');

// GET /coisas - Listar todos os coisas
router.get('/', coisasController.listarTodos);

// GET /coisas/tipo/:tipo - Buscar por tipo
router.get('/tipo/:tipo', coisasController.buscarPortipo);

// GET /coisas/:id - Buscar coisas específico por ID
router.get('/:id', coisasController.buscarPorId);

// POST /coisas- Criar novo coisas
router.post('/', coisasController.criar);

// PUT /coisas/:id - Atualizar coisas completo
router.put('/:id', coisasController.atualizar);

// DELETE /coisas/:id - Deletar coisas
router.delete('/:id', coisasController.deletar);

module.exports = router;