import { Component, afterNextRender, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CarrinhoService } from './carrinho.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-carrinho',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  protected readonly carrinho = inject(CarrinhoService);
  protected readonly sincronizando = signal(true);
  protected readonly erroApi = signal(false);
  protected readonly estoqueAtualizado = signal(false);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  constructor() {
    afterNextRender(() => { void this.sincronizarCarrinho(); });
  }

  private async sincronizarCarrinho(): Promise<void> {
    try {
      this.estoqueAtualizado.set(await this.carrinho.sincronizarComApi());
    } catch {
      this.erroApi.set(true);
    } finally {
      this.sincronizando.set(false);
    }
  }

  async continuarEntrega(): Promise<void> {
    if (!this.auth.cliente()) { await this.router.navigate(['/login'], { queryParams: { redirect: '/entrega' } }); return; }
    await this.router.navigate(['/entrega']);
  }
}
