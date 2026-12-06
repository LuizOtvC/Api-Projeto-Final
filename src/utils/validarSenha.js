// Devolve uma lista de erros. Lista vazia = senha forte.
export function validarSenha(senha) {
  if (typeof senha !== 'string') return ['senha é obrigatória'];

  const erros = [];
  if (senha.length < 8) erros.push('senha precisa ter pelo menos 8 caracteres');
  if (Buffer.byteLength(senha, 'utf8') > 72) erros.push('senha pode ter no máximo 72 caracteres');
  if (!/[A-Z]/.test(senha)) erros.push('senha precisa ter pelo menos 1 letra maiúscula');
  if (!/[a-z]/.test(senha)) erros.push('senha precisa ter pelo menos 1 letra minúscula');
  if (!/\d/.test(senha)) erros.push('senha precisa ter pelo menos 1 número');
  if (!/[^A-Za-z0-9]/.test(senha)) erros.push('senha precisa ter pelo menos 1 caractere especial (ex: !@#$%)');
  if (/\s/.test(senha)) erros.push('senha não pode ter espaços');

  return erros;
}