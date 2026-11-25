import { Component, inject } from '@angular/core';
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
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  async continuarEntrega(): Promise<void> {
    if (!this.auth.cliente()) { await this.router.navigate(['/login'], { queryParams: { redirect: '/entrega' } }); return; }
    await this.router.navigate(['/entrega']);
  }
}
