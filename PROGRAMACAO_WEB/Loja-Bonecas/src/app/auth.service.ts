import { Injectable, afterNextRender, signal } from '@angular/core';

export interface ClienteLogado { id: number; nome: string; email: string; cpf: string; dataNascimento: string; }
const API = 'http://localhost:8081/api';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _cliente = signal<ClienteLogado | null>(null);
  readonly cliente = this._cliente.asReadonly();
  readonly sessaoCarregando = signal(true);
  constructor() { afterNextRender(() => { void this.restaurarSessao(); }); }

  async cadastrar(dados: { nome: string; email: string; cpf: string; dataNascimento: string; senha: string }): Promise<void> {
    await requisicaoApi('/auth/cadastro', dados);
    this._cliente.set(await requisicaoApi<ClienteLogado>('/auth/ativo'));
    this.sessaoCarregando.set(false);
  }
  async entrar(email: string, senha: string): Promise<void> {
    await requisicaoApi('/auth/login', { email, senha });
    this._cliente.set(await requisicaoApi<ClienteLogado>('/auth/ativo'));
    this.sessaoCarregando.set(false);
  }
  async sair(): Promise<void> {
    try { await requisicaoApi('/auth/logout', {}); } finally { this._cliente.set(null); }
  }
  async restaurarSessao(): Promise<void> {
    try { this._cliente.set(await requisicaoApi<ClienteLogado>('/auth/ativo')); }
    catch { this._cliente.set(null); }
    finally { this.sessaoCarregando.set(false); }
  }
}

export async function requisicaoApi<T>(caminho: string, corpo?: unknown): Promise<T> {
  const response = await fetch(`${API}${caminho}`, {
    method: corpo === undefined ? 'GET' : 'POST',
    credentials: 'include',
    headers: corpo === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (!response.ok) {
    let mensagem = `Não foi possível concluir a solicitação (${response.status}).`;
    try {
      const erro = await response.json() as { detail?: string; message?: string };
      mensagem = erro.detail || erro.message || mensagem;
    } catch { /* resposta sem JSON */ }
    throw new Error(mensagem);
  }
  if (response.status === 204) return undefined as T;
  return await response.json() as T;
}
