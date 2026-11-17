import { Component, HostListener, signal } from '@angular/core';

type TipoDaltonismo =
  | 'protanopia'
  | 'protanomalia'
  | 'deuteranopia'
  | 'deuteranomalia'
  | 'tritanopia'
  | 'tritanomalia'
  | 'acromatopsia';

@Component({
  selector: 'app-acessibilidade',
  templateUrl: './acessibilidade.html',
  styleUrl: './acessibilidade.css',
  host: {
    '[class.apoio-dislexia]': 'apoioDislexia()',
    '[class.fonte-arial]': "fonteLeitura() === 'arial'",
    '[class.fonte-verdana]': "fonteLeitura() === 'verdana'",
    '[class.fonte-calibri]': "fonteLeitura() === 'calibri'",
    '[class.fonte-opendyslexic]': "fonteLeitura() === 'opendyslexic'",
    '[class.tamanho-12]': "tamanhoLeitura() === '12'",
    '[class.espacamento-2]': "espacamentoLeitura() === '2'",
    '[class.fundo-cinza]': "fundoLeitura() === 'cinza'",
    '[class.fundo-rosa]': "fundoLeitura() === 'rosa'",
    '[class.protanopia]': "tipoDaltonismo() === 'protanopia'",
    '[class.protanomalia]': "tipoDaltonismo() === 'protanomalia'",
    '[class.deuteranopia]': "tipoDaltonismo() === 'deuteranopia'",
    '[class.deuteranomalia]': "tipoDaltonismo() === 'deuteranomalia'",
    '[class.tritanopia]': "tipoDaltonismo() === 'tritanopia'",
    '[class.tritanomalia]': "tipoDaltonismo() === 'tritanomalia'",
    '[class.acromatopsia]': "tipoDaltonismo() === 'acromatopsia'",
    '[class.texto-grande]': "nivelTexto() === 'grande'",
    '[class.texto-super-grande]': "nivelTexto() === 'super-grande'",
  },
})
export class Acessibilidade {
  protected readonly painelAberto = signal(false);
  protected readonly lequeDaltonismoAberto = signal(false);
  protected readonly apoioDislexia = signal(this.lerPreferencia('apoio-dislexia'));
  protected readonly tipoDaltonismo = signal<TipoDaltonismo | null>(this.lerTipoDaltonismo());
  protected readonly nivelTexto = signal(this.lerNivelTexto());
  protected readonly fonteLeitura = signal(this.lerOpcao('fonte-leitura', 'verdana'));
  protected readonly tamanhoLeitura = signal(this.lerOpcao('tamanho-leitura', '14'));
  protected readonly espacamentoLeitura = signal(this.lerOpcao('espacamento-leitura', '1.5'));
  protected readonly fundoLeitura = signal(this.lerOpcao('fundo-leitura', 'creme'));
  protected readonly reguaLeitura = signal(this.lerPreferencia('regua-leitura'));
  protected readonly posicaoRegua = signal(120);

  protected readonly tiposDaltonismo: { id: TipoDaltonismo; nome: string; descricao: string; amostras: [string, string, string] }[] = [
    { id: 'protanopia', nome: 'Protanopia', descricao: 'Percepção reduzida do vermelho', amostras: ['#1f5f8b', '#e6a23c', '#dceaf3'] },
    { id: 'protanomalia', nome: 'Protanomalia', descricao: 'Sensibilidade menor ao vermelho', amostras: ['#316b8c', '#d28b2f', '#e3eef2'] },
    { id: 'deuteranopia', nome: 'Deuteranopia', descricao: 'Percepção reduzida do verde', amostras: ['#005c91', '#e17b00', '#e6f1f7'] },
    { id: 'deuteranomalia', nome: 'Deuteranomalia', descricao: 'Sensibilidade menor ao verde', amostras: ['#005a9c', '#d55e00', '#f5f9fc'] },
    { id: 'tritanopia', nome: 'Tritanopia', descricao: 'Percepção reduzida do azul', amostras: ['#773f8c', '#bd4f24', '#f4eaf5'] },
    { id: 'tritanomalia', nome: 'Tritanomalia', descricao: 'Sensibilidade menor ao azul', amostras: ['#754c88', '#c45236', '#f7edf2'] },
    { id: 'acromatopsia', nome: 'Acromatopsia', descricao: 'Interface em tons de cinza', amostras: ['#222222', '#777777', '#eeeeee'] },
  ];

  protected alternarPreferencia(preferencia: 'apoio-dislexia' | 'regua-leitura'): void {
    const estado = {
      'apoio-dislexia': this.apoioDislexia,
      'regua-leitura': this.reguaLeitura,
    }[preferencia];
    const novoValor = !estado();
    estado.set(novoValor);
    try {
      localStorage.setItem(`acessibilidade-${preferencia}`, String(novoValor));
    } catch {
      // A preferência segue ativa nesta sessão quando o navegador bloqueia o armazenamento.
    }
  }

  protected definirNivelTexto(nivel: 'normal' | 'grande' | 'super-grande'): void {
    this.nivelTexto.set(nivel);
    try {
      if (nivel === 'normal') localStorage.removeItem('acessibilidade-nivel-texto');
      else localStorage.setItem('acessibilidade-nivel-texto', nivel);
      localStorage.removeItem('acessibilidade-texto-ampliado');
    } catch {
      // O tamanho selecionado segue ativo nesta sessão quando o navegador bloqueia o armazenamento.
    }
  }

  protected salvarOpcao(opcao: 'fonte-leitura' | 'tamanho-leitura' | 'espacamento-leitura' | 'fundo-leitura', valor: string): void {
    const valoresValidos: Record<typeof opcao, string[]> = {
      'fonte-leitura': ['arial', 'verdana', 'calibri', 'opendyslexic'],
      'tamanho-leitura': ['12', '14'],
      'espacamento-leitura': ['1.5', '2'],
      'fundo-leitura': ['creme', 'cinza', 'rosa'],
    };
    if (!valoresValidos[opcao].includes(valor)) return;

    const sinais = {
      'fonte-leitura': this.fonteLeitura,
      'tamanho-leitura': this.tamanhoLeitura,
      'espacamento-leitura': this.espacamentoLeitura,
      'fundo-leitura': this.fundoLeitura,
    };
    sinais[opcao].set(valor);
    try {
      localStorage.setItem(`acessibilidade-${opcao}`, valor);
    } catch {
      // A preferência segue ativa nesta sessão quando o navegador bloqueia o armazenamento.
    }
  }

  @HostListener('document:pointermove', ['$event'])
  protected acompanharPonteiro(evento: PointerEvent): void {
    if (this.reguaLeitura()) this.posicaoRegua.set(Math.max(0, evento.clientY - 18));
  }

  @HostListener('document:keydown', ['$event'])
  protected moverReguaPeloTeclado(evento: KeyboardEvent): void {
    if (!this.reguaLeitura() || !['ArrowUp', 'ArrowDown'].includes(evento.key)) return;
    const alvo = evento.target as HTMLElement | null;
    if (alvo?.closest('input, textarea, select, [contenteditable="true"]')) return;
    evento.preventDefault();
    const passo = evento.key === 'ArrowDown' ? 28 : -28;
    this.posicaoRegua.update(posicao => Math.max(0, Math.min(window.innerHeight - 36, posicao + passo)));
  }

  protected alternarLequeDaltonismo(): void {
    this.lequeDaltonismoAberto.update(aberto => !aberto);
  }

  protected selecionarDaltonismo(tipo: TipoDaltonismo | null): void {
    this.tipoDaltonismo.set(tipo);
    try {
      if (tipo) localStorage.setItem('acessibilidade-tipo-daltonismo', tipo);
      else localStorage.removeItem('acessibilidade-tipo-daltonismo');
      localStorage.setItem('acessibilidade-paleta-daltonismo', String(tipo !== null));
    } catch {
      // A preferência segue ativa nesta sessão quando o navegador bloqueia o armazenamento.
    }
  }

  protected voltarAoPadrao(): void {
    this.apoioDislexia.set(false);
    this.tipoDaltonismo.set(null);
    this.nivelTexto.set('normal');
    this.reguaLeitura.set(false);
    this.fonteLeitura.set('verdana');
    this.tamanhoLeitura.set('14');
    this.espacamentoLeitura.set('1.5');
    this.fundoLeitura.set('creme');
    this.posicaoRegua.set(120);

    try {
      [
        'acessibilidade-apoio-dislexia',
        'acessibilidade-alto-contraste',
        'acessibilidade-tipo-daltonismo',
        'acessibilidade-paleta-daltonismo',
        'acessibilidade-nivel-texto',
        'acessibilidade-texto-ampliado',
        'acessibilidade-movimento-reduzido',
        'acessibilidade-regua-leitura',
        'acessibilidade-fonte-leitura',
        'acessibilidade-tamanho-leitura',
        'acessibilidade-espacamento-leitura',
        'acessibilidade-fundo-leitura',
      ].forEach(chave => localStorage.removeItem(chave));
    } catch {
      // As preferências visuais já foram restauradas nesta sessão.
    }
  }

  protected fecharPainel(): void {
    this.painelAberto.set(false);
    this.lequeDaltonismoAberto.set(false);
  }

  protected alternarPainel(): void {
    this.painelAberto.update(aberto => !aberto);
  }

  private lerPreferencia(preferencia: string): boolean {
    try {
      return typeof localStorage !== 'undefined' && localStorage.getItem(`acessibilidade-${preferencia}`) === 'true';
    } catch {
      return false;
    }
  }

  private lerOpcao(opcao: string, padrao: string): string {
    try {
      return localStorage.getItem(`acessibilidade-${opcao}`) ?? padrao;
    } catch {
      return padrao;
    }
  }

  private lerNivelTexto(): 'normal' | 'grande' | 'super-grande' {
    try {
      const salvo = localStorage.getItem('acessibilidade-nivel-texto');
      if (salvo === 'grande' || salvo === 'super-grande') return salvo;
      return localStorage.getItem('acessibilidade-texto-ampliado') === 'true' ? 'grande' : 'normal';
    } catch {
      return 'normal';
    }
  }

  private lerTipoDaltonismo(): TipoDaltonismo | null {
    try {
      const salvo = localStorage.getItem('acessibilidade-tipo-daltonismo');
      const tipos: TipoDaltonismo[] = ['protanopia', 'protanomalia', 'deuteranopia', 'deuteranomalia', 'tritanopia', 'tritanomalia', 'acromatopsia'];
      if (salvo && tipos.includes(salvo as TipoDaltonismo)) return salvo as TipoDaltonismo;
      return localStorage.getItem('acessibilidade-paleta-daltonismo') === 'true' ? 'deuteranomalia' : null;
    } catch {
      return null;
    }
  }
}
