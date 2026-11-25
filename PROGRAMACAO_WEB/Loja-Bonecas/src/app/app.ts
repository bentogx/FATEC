import { Component, inject, signal } from '@angular/core';
import { Acessibilidade } from './acessibilidade/acessibilidade';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CarrinhoService } from './carrinho/carrinho.service';
import { PesquisaService } from './pesquisa.service';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';

@Component({
  imports: [Acessibilidade, RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Matharazzo Dolls');
  protected readonly carrinho = inject(CarrinhoService);
  protected readonly pesquisa = inject(PesquisaService);
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly anoAtual = new Date().getFullYear();
  protected pesquisar(): void {
    void this.router.navigate(['/produtos']);
  }
  protected async sair(): Promise<void> { await this.auth.sair(); await this.router.navigate(['/']); }
  protected async abrirMinhaConta(): Promise<void> { await this.router.navigate(['/minha-conta']); }
}
