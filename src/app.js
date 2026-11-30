// app.js: monta a aplicação Express (middlewares e rotas).
import express from 'express';
import { ErroApi } from './erros.js';
import categoriasRoutes from './routes/categoriasRoutes.js';
import authRoutes from './routes/authRoutes.js';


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
app.use('/api/categorias', categoriasRoutes);
app.use('/api/auth', authRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', horario: new Date().toISOString() });
});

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

// Tratamento de erros: sempre o último app.use. Todo erro sai no mesmo formato.
app.use((erro, req, res, next) => {
  // erros que nós mesmos lançamos com throw new ErroApi(...)
  if (erro instanceof ErroApi) {
    return res.status(erro.status).json({ erro: erro.message, detalhes: erro.detalhes });
  }
  // JSON mal escrito no corpo da requisição
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
  }
  // Prisma: valor repetido num campo único (@unique)
  if (erro.code === 'P2002') {
    return res.status(409).json({ erro: 'Já existe um registro com esse valor' });
  }
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno no servidor' });
});

export default app;