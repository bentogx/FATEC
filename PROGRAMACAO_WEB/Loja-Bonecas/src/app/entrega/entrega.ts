import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, requisicaoApi } from '../auth.service';
import { CarrinhoService } from '../carrinho/carrinho.service';

interface EnderecoCep { cep: string; logradouro: string; bairro: string; cidade: string; uf: string; }
interface Frete { uf: string; regiao: string; valor: number; }
interface PedidoCriado { id: number; subtotal: number; frete: number; total: number; status: string; }

@Component({
  selector: 'app-entrega',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './entrega.html',
  styleUrl: './entrega.css',
})
export class Entrega {
  protected readonly carrinho = inject(CarrinhoService);
  protected readonly endereco = signal<EnderecoCep | null>(null);
  protected readonly frete = signal<Frete | null>(null);
  protected readonly pedido = signal<PedidoCriado | null>(null);
  protected readonly erro = signal('');
  protected readonly consultandoCep = signal(false);
  protected readonly finalizando = signal(false);
  protected cep = '';
  protected numero = '';
  protected complemento = '';
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  async buscarCep(): Promise<void> {
    this.erro.set(''); this.endereco.set(null); this.frete.set(null);
    const cepLimpo = this.cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) { this.erro.set('Digite um CEP válido com 8 números.'); return; }
    this.consultandoCep.set(true);
    try {
      const endereco = await requisicaoApi<EnderecoCep>(`/entrega/cep/${cepLimpo}`);
      this.endereco.set(endereco);
      this.frete.set(await requisicaoApi<Frete>(`/entrega/frete/${endereco.uf}`));
    } catch (e) { this.erro.set(e instanceof Error ? e.message : 'Não foi possível consultar esse CEP.'); }
    finally { this.consultandoCep.set(false); }
  }

  async finalizarPedido(): Promise<void> {
    this.erro.set('');
    if (!this.auth.cliente()) {
      await this.router.navigate(['/login'], { queryParams: { redirect: '/entrega' } });
      return;
    }
    if (!this.endereco() || !this.frete()) { this.erro.set('Consulte o CEP antes de continuar.'); return; }
    if (!this.numero.trim()) { this.erro.set('Informe o número do endereço.'); return; }
    this.finalizando.set(true);
    try {
      const criado = await requisicaoApi<PedidoCriado>('/pedidos', {
        itens: this.carrinho.itens().map(item => ({ produtoId: item.produto.id, quantidade: item.quantidade })),
        endereco: { cep: this.endereco()!.cep, numero: this.numero, complemento: this.complemento },
      });
      this.pedido.set(criado);
      this.carrinho.limpar();
    } catch (e) { this.erro.set(e instanceof Error ? e.message : 'Não foi possível registrar o pedido.'); }
    finally { this.finalizando.set(false); }
  }
}
