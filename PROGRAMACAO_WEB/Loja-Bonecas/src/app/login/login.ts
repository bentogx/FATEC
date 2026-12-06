import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  protected email = '';
  protected senha = '';
  protected readonly enviado = signal(false);
  protected readonly carregando = signal(false);
  protected readonly erro = signal('');
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected async entrar(): Promise<void> {
    this.erro.set(''); this.carregando.set(true);
    try {
      await this.auth.entrar(this.email, this.senha); this.enviado.set(true);
      const destino = this.route.snapshot.queryParamMap.get('redirect') || '/';
      await this.router.navigateByUrl(destino.startsWith('/') ? destino : '/');
    }
    catch (e) { this.erro.set(e instanceof Error ? e.message : 'Não foi possível entrar.'); }
    finally { this.carregando.set(false); }
  }
}
