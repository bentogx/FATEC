import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { requisicaoApi } from '../auth.service';

interface ItemPedido {
  produtoId: number;
  nome: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

interface Pedido {
  id: number;
  criadoEm: string;
  status: string;
  subtotal: number;
  frete: number;
  total: number;
  endereco: string;
  itens: ItemPedido[];
}

@Component({
  selector: 'app-meus-pedidos',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './meus-pedidos.html',
  styleUrl: './meus-pedidos.css',
})
export class MeusPedidos {
  private readonly pedidosApi = '/pedidos';
  protected readonly pedidos = signal<Pedido[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal('');

  constructor() {
    afterNextRender(() => { void this.carregarPedidos(); });
  }

  private async carregarPedidos(): Promise<void> {
    try {
      this.pedidos.set(await requisicaoApi<Pedido[]>(this.pedidosApi));
    } catch (erro) {
      this.erro.set(erro instanceof Error ? erro.message : 'Não foi possível carregar seus pedidos.');
    } finally {
      this.carregando.set(false);
    }
  }
}
