import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  protected nome = '';
  protected email = '';
  protected cpf = '';
  protected dataNascimento = '';
  protected senha = '';
  protected readonly dataMaxima = (() => {
    const hoje = new Date();
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    return hoje.toISOString().slice(0, 10);
  })();
  protected readonly enviado = signal(false);
  protected readonly carregando = signal(false);
  protected readonly erro = signal('');
  private readonly auth = inject(AuthService);

  protected async cadastrar(): Promise<void> {
    this.erro.set(''); this.enviado.set(false); this.carregando.set(true);
    try {
      await this.auth.cadastrar({ nome: this.nome, email: this.email, cpf: this.cpf, dataNascimento: this.dataNascimento, senha: this.senha });
      this.enviado.set(true); this.senha = '';
    } catch (e) { this.erro.set(e instanceof Error ? e.message : 'Não foi possível criar o cadastro.'); }
    finally { this.carregando.set(false); }
  }
}
