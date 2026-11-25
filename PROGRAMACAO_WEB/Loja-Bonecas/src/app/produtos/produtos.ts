import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarrinhoService } from '../carrinho/carrinho.service';
import { FotoProduto, Produto } from '../produto.model';
import { PesquisaService } from '../pesquisa.service';

@Component({
  selector: 'app-produtos',
  imports: [CurrencyPipe],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  private readonly carrinho = inject(CarrinhoService);
  private readonly pesquisa = inject(PesquisaService);

  /** id do último produto adicionado (para mostrar "Adicionado ✓" por um instante). */
  protected readonly adicionadoId = signal<number | null>(null);
  protected readonly fotoSelecionada = signal<Record<number, number>>({});
  protected readonly produtoDetalhado = signal<Produto | null>(null);
  protected readonly avisoEstoqueId = signal<number | null>(null);

  protected readonly produtos = signal<Produto[]>([]);
  protected readonly carregandoProdutos = signal(true);
  protected readonly erroProdutos = signal(false);

  constructor() {
    afterNextRender(() => { void this.carregarProdutos(); });
  }

  private async carregarProdutos(): Promise<void> {
    try {
      const resposta = await fetch('http://localhost:8081/api/produtos');
      if (!resposta.ok) throw new Error('Não foi possível carregar os produtos.');
      this.produtos.set(await resposta.json() as Produto[]);
    } catch {
      this.erroProdutos.set(true);
    } finally {
      this.carregandoProdutos.set(false);
    }
  }

  protected readonly produtosFiltrados = computed(() => {
    const termo = this.pesquisa.termo().trim().toLocaleLowerCase('pt-BR');
    if (!termo) return this.produtos();
    return this.produtos().filter((produto) =>
      `${produto.nome} ${produto.descricao}`.toLocaleLowerCase('pt-BR').includes(termo),
    );
  });

  protected indiceFoto(produto: Produto): number {
    return this.fotoSelecionada()[produto.id] ?? 0;
  }

  protected fotoAtual(produto: Produto): FotoProduto | undefined {
    return produto.imagens[this.indiceFoto(produto)];
  }

  protected selecionarFoto(produto: Produto, indice: number): void {
    this.fotoSelecionada.update((selecionadas) => ({ ...selecionadas, [produto.id]: indice }));
  }

  protected navegarFotos(produto: Produto, direcao: -1 | 1): void {
    const quantidade = produto.imagens.length;
    if (quantidade < 2) return;
    this.selecionarFoto(produto, (this.indiceFoto(produto) + direcao + quantidade) % quantidade);
  }

  protected abrirDetalhes(produto: Produto): void {
    this.produtoDetalhado.set(produto);
  }

  protected fecharDetalhes(): void {
    this.produtoDetalhado.set(null);
  }

  protected adicionar(produto: Produto): void {
    if (!this.carrinho.adicionar(produto)) {
      this.avisoEstoqueId.set(produto.id);
      return;
    }
    this.avisoEstoqueId.set(null);
    this.adicionadoId.set(produto.id);
    setTimeout(() => {
      if (this.adicionadoId() === produto.id) this.adicionadoId.set(null);
    }, 1200);
  }

  protected estoqueRestante(produto: Produto): number | undefined {
    if (produto.estoque === undefined) return undefined;
    const noCarrinho = this.carrinho.itens().find((item) => item.produto.id === produto.id)?.quantidade ?? 0;
    return Math.max(0, produto.estoque - noCarrinho);
  }

  protected podeAdicionar(produto: Produto): boolean {
    const restante = this.estoqueRestante(produto);
    return restante === undefined || restante > 0;
  }
}
