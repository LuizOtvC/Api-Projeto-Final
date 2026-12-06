// Funções que as páginas usam para falar com a API.
// Os nomes são os mesmos de antes, então as páginas não precisam mudar.
import { chamarApi } from "@/lib/api";

// ---------- categorias
export function listarCategorias() {
  return chamarApi("/categorias");
}

export function criarCategoria({ nome }) {
  return chamarApi("/categorias", { method: "POST", body: { nome } });
}

// ---------- chamados
export function listarChamados() {
  return chamarApi("/chamados");
}

export function buscarChamado(id) {
  return chamarApi(`/chamados/${id}`);
}

// monta o corpo que a API espera (números como número)
function montarChamado(dados) {
  return {
    titulo: dados.titulo?.trim(),
    descricao: dados.descricao?.trim(),
    prioridade: dados.prioridade,
    status: dados.status,
    categoria_id: Number(dados.categoria_id),
  };
}

export function criarChamado(dados) {
  return chamarApi("/chamados", { method: "POST", body: montarChamado(dados) });
}

export function atualizarChamado(id, dados) {
  return chamarApi(`/chamados/${id}`, {
    method: "PUT",
    body: montarChamado(dados),
  });
}

export function excluirChamado(id) {
  return chamarApi(`/chamados/${id}`, { method: "DELETE" });
}

// ---------- usuários, cadastro e login
export function cadastrarUsuario({ nome, email, senha }) {
  return chamarApi("/auth/cadastro", {
    method: "POST",
    body: { nome, email, senha },
  });
}

export function fazerLogin({ email, senha }) {
  return chamarApi("/auth/login", { method: "POST", body: { email, senha } });
}