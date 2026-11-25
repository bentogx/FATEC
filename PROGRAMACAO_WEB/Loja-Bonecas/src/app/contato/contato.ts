import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { requisicaoApi } from '../auth.service';

@Component({
  selector: 'app-contato',
  imports: [FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {
  protected nome = '';
  protected email = '';
  protected mensagem = '';
  protected readonly enviado = signal(false);
  protected readonly erro = signal('');
  protected readonly carregando = signal(false);

  async enviar(): Promise<void> {
    this.erro.set(''); this.enviado.set(false); this.carregando.set(true);
    try {
      await requisicaoApi('/contato', { nome: this.nome, email: this.email, mensagem: this.mensagem });
      this.enviado.set(true); this.nome = ''; this.email = ''; this.mensagem = '';
    } catch (e) { this.erro.set(e instanceof Error ? e.message : 'Não foi possível enviar a mensagem.'); }
    finally { this.carregando.set(false); }
  }
}
