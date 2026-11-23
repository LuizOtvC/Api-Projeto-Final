import express from 'express';
// Ajuste o nome do arquivo caso seja chamadoController.js (no singular)
import {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
} from './controllers/chamadosController.js';

const app = express();

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Rota de saúde: usada por serviços de nuvem para saber se a API está viva
app.get('/health', (req, res) => {
  res.json({ status: 'ok', horario: new Date().toISOString() });
});

// Rota raiz: apresenta a API
app.get('/', (req, res) => {
  res.json({
    nome: 'API do meu projeto',
    versao: '0.2.0',
    rotas: ['GET /health', 'CRUD /api/chamados'],
  });
});

// Rotas de Chamados (agora usando o controller com Prisma)
app.get('/api/chamados', listar);
app.get('/api/chamados/:id', buscarPorId);
app.post('/api/chamados', criar);
app.put('/api/chamados/:id', atualizar);
app.delete('/api/chamados/:id', excluir);

export default app;