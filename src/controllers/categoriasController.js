// Controller de categorias (tabela de apoio): listar, cadastrar e excluir.
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

// limite de categorias (padrão: 10; pode vir do .env)
const LIMITE_CATEGORIAS = Number(process.env.LIMITE_CATEGORIAS) || 10;

// GET /api/categorias
export async function listar(req, res) {
  const categorias = await prisma.categoria.findMany({ orderBy: { nome: 'asc' } });
  res.json(categorias);
}

// POST /api/categorias
export async function criar(req, res) {
  const { nome } = req.body ?? {};
  if (typeof nome !== 'string' || nome.trim() === '') {
    throw new ErroApi(400, 'Dados inválidos', ['nome é obrigatório e precisa ser um texto']);
  }

  const total = await prisma.categoria.count();
  if (total >= LIMITE_CATEGORIAS) {
    throw new ErroApi(409, `Limite de ${LIMITE_CATEGORIAS} categorias atingido.`);
  }

  // nome repetido: o banco recusa (@unique) e o app.js responde 409
  const nova = await prisma.categoria.create({ data: { nome: nome.trim() } });
  res.status(201).json(nova);
}

// DELETE /api/categorias/:id
export async function remover(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    throw new ErroApi(400, 'Id inválido');
  }

  try {
    await prisma.categoria.delete({ where: { id } });
  } catch (e) {
    if (e.code === 'P2025') {
      throw new ErroApi(404, 'Categoria não encontrada.');
    }
    if (e.code === 'P2003') {
      throw new ErroApi(409, 'Não dá para excluir: existem chamados nessa categoria.');
    }
    throw e;
  }

  res.status(204).send(); // excluiu: sem corpo
}