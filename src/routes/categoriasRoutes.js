// Routes de categorias: só listar e cadastrar.
import { Router } from 'express';
import { listar, buscarPorId, criar, atualizar, excluir } from '../controllers/chamadosController.js';

const router = Router();

router.get('/', listar);
router.post('/', criar);

export default router;