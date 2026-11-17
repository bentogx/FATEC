import { Component, signal } from '@angular/core';
import * as i0 from "@angular/core";
export class Acessibilidade {
    painelAberto = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "painelAberto" }] : /* istanbul ignore next */ []));
    altoContraste = signal(this.lerPreferencia('alto-contraste'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "altoContraste" }] : /* istanbul ignore next */ []));
    paletaDaltonismo = signal(this.lerPreferencia('paleta-daltonismo'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "paletaDaltonismo" }] : /* istanbul ignore next */ []));
    textoAmpliado = signal(this.lerPreferencia('texto-ampliado'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "textoAmpliado" }] : /* istanbul ignore next */ []));
    movimentoReduzido = signal(this.lerPreferencia('movimento-reduzido'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "movimentoReduzido" }] : /* istanbul ignore next */ []));
    alternarPreferencia(preferencia) {
        const estado = {
            'alto-contraste': this.altoContraste,
            'paleta-daltonismo': this.paletaDaltonismo,
            'texto-ampliado': this.textoAmpliado,
            'movimento-reduzido': this.movimentoReduzido,
        }[preferencia];
        const novoValor = !estado();
        estado.set(novoValor);
        try {
            localStorage.setItem(`acessibilidade-${preferencia}`, String(novoValor));
        }
        catch {
            // A preferência segue ativa nesta sessão quando o navegador bloqueia o armazenamento.
        }
    }
    fecharPainel() {
        this.painelAberto.set(false);
    }
    alternarPainel() {
        this.painelAberto.update(aberto => !aberto);
    }
    lerPreferencia(preferencia) {
        try {
            return typeof localStorage !== 'undefined' && localStorage.getItem(`acessibilidade-${preferencia}`) === 'true';
        }
        catch {
            return false;
        }
    }
    static ɵfac = function Acessibilidade_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Acessibilidade)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Acessibilidade, selectors: [["app-acessibilidade"]], hostVars: 8, hostBindings: function Acessibilidade_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵclassProp("alto-contraste", ctx.altoContraste())("paleta-daltonismo", ctx.paletaDaltonismo())("texto-ampliado", ctx.textoAmpliado())("movimento-reduzido", ctx.movimentoReduzido());
        } }, decls: 17, vars: 12, consts: [["type", "button", "aria-controls", "painel-acessibilidade", 1, "botao-acessibilidade", 3, "click"], ["aria-hidden", "true"], ["id", "painel-acessibilidade", "aria-labelledby", "titulo-acessibilidade", 1, "painel-acessibilidade", 3, "keydown.escape", "hidden"], [1, "cabecalho-painel-acessibilidade"], ["id", "titulo-acessibilidade"], ["type", "button", "aria-label", "Fechar op\u00E7\u00F5es de acessibilidade", 1, "fechar-acessibilidade", 3, "click"], ["type", "button", 1, "controle-acessibilidade", 3, "click"]], template: function Acessibilidade_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "button", 0);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_0_listener() { return ctx.alternarPainel(); });
            i0.ɵɵdomElementStart(1, "span", 1);
            i0.ɵɵtext(2);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(3, "aside", 2);
            i0.ɵɵdomListener("keydown.escape", function Acessibilidade_Template_aside_keydown_escape_3_listener() { return ctx.fecharPainel(); });
            i0.ɵɵdomElementStart(4, "div", 3)(5, "h2", 4);
            i0.ɵɵtext(6, "Acessibilidade visual");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(7, "button", 5);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_7_listener() { return ctx.fecharPainel(); });
            i0.ɵɵtext(8, "\u00D7");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(9, "button", 6);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_9_listener() { return ctx.alternarPreferencia("alto-contraste"); });
            i0.ɵɵtext(10);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(11, "button", 6);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_11_listener() { return ctx.alternarPreferencia("paleta-daltonismo"); });
            i0.ɵɵtext(12);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "button", 6);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_13_listener() { return ctx.alternarPreferencia("texto-ampliado"); });
            i0.ɵɵtext(14);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(15, "button", 6);
            i0.ɵɵdomListener("click", function Acessibilidade_Template_button_click_15_listener() { return ctx.alternarPreferencia("movimento-reduzido"); });
            i0.ɵɵtext(16);
            i0.ɵɵdomElementEnd()();
        } if (rf & 2) {
            i0.ɵɵattribute("aria-expanded", ctx.painelAberto())("aria-label", ctx.painelAberto() ? "Fechar op\u00E7\u00F5es de acessibilidade" : "Abrir op\u00E7\u00F5es de acessibilidade");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.painelAberto() ? "\u00D7" : "Aa");
            i0.ɵɵadvance();
            i0.ɵɵdomProperty("hidden", !ctx.painelAberto());
            i0.ɵɵadvance(6);
            i0.ɵɵattribute("aria-pressed", ctx.altoContraste());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.altoContraste() ? "Desativar alto contraste" : "Ativar alto contraste", " ");
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.paletaDaltonismo());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.paletaDaltonismo() ? "Desativar paleta para daltonismo" : "Paleta para daltonismo", " ");
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.textoAmpliado());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.textoAmpliado() ? "Texto padr\u00E3o" : "Aumentar texto", " ");
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.movimentoReduzido());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.movimentoReduzido() ? "Permitir anima\u00E7\u00F5es" : "Reduzir movimento", " ");
        } }, styles: ["[_nghost-%COMP%] {\n  display: contents;\n}\n\n.botao-acessibilidade[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 51;\n  top: 50%;\n  right: 0;\n  display: grid;\n  width: 3.25rem;\n  min-height: 3.5rem;\n  place-items: center;\n  transform: translateY(-50%);\n  border: 2px solid #fff;\n  border-right: 0;\n  border-radius: 0.8rem 0 0 0.8rem;\n  background: var(--%NS%cor-titulo);\n  color: #fff;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.22);\n  font: 700 1rem system-ui, sans-serif;\n  cursor: pointer;\n}\n\n.botao-acessibilidade[_ngcontent-%COMP%]:hover {\n  width: 3.6rem;\n}\n\n.painel-acessibilidade[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 50;\n  top: 50%;\n  right: 4rem;\n  display: flex;\n  width: min(21rem, calc(100vw - 5rem));\n  max-height: min(90vh, 28rem);\n  flex-direction: column;\n  gap: 0.65rem;\n  overflow-y: auto;\n  padding: 1rem;\n  transform: translateY(-50%);\n  border: 1px solid #d8cbd0;\n  border-radius: 0.9rem;\n  background: var(--%NS%cor-superficie);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.2);\n}\n\n.painel-acessibilidade[hidden][_ngcontent-%COMP%] {\n  display: none;\n}\n\n.cabecalho-painel-acessibilidade[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n\n.cabecalho-painel-acessibilidade[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--%NS%cor-titulo);\n  font-size: 1.05rem;\n}\n\n.fechar-acessibilidade[_ngcontent-%COMP%] {\n  display: grid;\n  width: 2rem;\n  height: 2rem;\n  flex: 0 0 auto;\n  place-items: center;\n  border: 1px solid var(--%NS%cor-titulo);\n  border-radius: 50%;\n  background: #fff;\n  color: var(--%NS%cor-titulo);\n  font-size: 1.35rem;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.controle-acessibilidade[_ngcontent-%COMP%] {\n  min-height: 2.75rem;\n  padding: 0.55rem 0.75rem;\n  border: 2px solid var(--%NS%cor-titulo);\n  border-radius: 0.5rem;\n  background: #fff;\n  color: var(--%NS%cor-titulo);\n  font: inherit;\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.controle-acessibilidade[aria-pressed=\"true\"][_ngcontent-%COMP%] {\n  background: var(--%NS%cor-titulo);\n  color: #fff;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Acessibilidade, [{
        type: Component,
        args: [{ selector: 'app-acessibilidade', host: {
                    '[class.alto-contraste]': 'altoContraste()',
                    '[class.paleta-daltonismo]': 'paletaDaltonismo()',
                    '[class.texto-ampliado]': 'textoAmpliado()',
                    '[class.movimento-reduzido]': 'movimentoReduzido()',
                }, template: "<button type=\"button\" class=\"botao-acessibilidade\" [attr.aria-expanded]=\"painelAberto()\"\n  aria-controls=\"painel-acessibilidade\" [attr.aria-label]=\"painelAberto() ? 'Fechar op\u00E7\u00F5es de acessibilidade' : 'Abrir op\u00E7\u00F5es de acessibilidade'\"\n  (click)=\"alternarPainel()\">\n  <span aria-hidden=\"true\">{{ painelAberto() ? '\u00D7' : 'Aa' }}</span>\n</button>\n\n<aside id=\"painel-acessibilidade\" class=\"painel-acessibilidade\" aria-labelledby=\"titulo-acessibilidade\"\n  [hidden]=\"!painelAberto()\" (keydown.escape)=\"fecharPainel()\">\n    <div class=\"cabecalho-painel-acessibilidade\">\n      <h2 id=\"titulo-acessibilidade\">Acessibilidade visual</h2>\n      <button type=\"button\" class=\"fechar-acessibilidade\" aria-label=\"Fechar op\u00E7\u00F5es de acessibilidade\"\n        (click)=\"fecharPainel()\">\u00D7</button>\n    </div>\n    <button type=\"button\" class=\"controle-acessibilidade\" [attr.aria-pressed]=\"altoContraste()\"\n      (click)=\"alternarPreferencia('alto-contraste')\">\n      {{ altoContraste() ? 'Desativar alto contraste' : 'Ativar alto contraste' }}\n    </button>\n    <button type=\"button\" class=\"controle-acessibilidade\" [attr.aria-pressed]=\"paletaDaltonismo()\"\n      (click)=\"alternarPreferencia('paleta-daltonismo')\">\n      {{ paletaDaltonismo() ? 'Desativar paleta para daltonismo' : 'Paleta para daltonismo' }}\n    </button>\n    <button type=\"button\" class=\"controle-acessibilidade\" [attr.aria-pressed]=\"textoAmpliado()\"\n      (click)=\"alternarPreferencia('texto-ampliado')\">\n      {{ textoAmpliado() ? 'Texto padr\u00E3o' : 'Aumentar texto' }}\n    </button>\n    <button type=\"button\" class=\"controle-acessibilidade\" [attr.aria-pressed]=\"movimentoReduzido()\"\n      (click)=\"alternarPreferencia('movimento-reduzido')\">\n      {{ movimentoReduzido() ? 'Permitir anima\u00E7\u00F5es' : 'Reduzir movimento' }}\n    </button>\n</aside>\n", styles: [":host {\n  display: contents;\n}\n\n.botao-acessibilidade {\n  position: fixed;\n  z-index: 51;\n  top: 50%;\n  right: 0;\n  display: grid;\n  width: 3.25rem;\n  min-height: 3.5rem;\n  place-items: center;\n  transform: translateY(-50%);\n  border: 2px solid #fff;\n  border-right: 0;\n  border-radius: 0.8rem 0 0 0.8rem;\n  background: var(--cor-titulo);\n  color: #fff;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.22);\n  font: 700 1rem system-ui, sans-serif;\n  cursor: pointer;\n}\n\n.botao-acessibilidade:hover {\n  width: 3.6rem;\n}\n\n.painel-acessibilidade {\n  position: fixed;\n  z-index: 50;\n  top: 50%;\n  right: 4rem;\n  display: flex;\n  width: min(21rem, calc(100vw - 5rem));\n  max-height: min(90vh, 28rem);\n  flex-direction: column;\n  gap: 0.65rem;\n  overflow-y: auto;\n  padding: 1rem;\n  transform: translateY(-50%);\n  border: 1px solid #d8cbd0;\n  border-radius: 0.9rem;\n  background: var(--cor-superficie);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.2);\n}\n\n.painel-acessibilidade[hidden] {\n  display: none;\n}\n\n.cabecalho-painel-acessibilidade {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n\n.cabecalho-painel-acessibilidade h2 {\n  margin: 0;\n  color: var(--cor-titulo);\n  font-size: 1.05rem;\n}\n\n.fechar-acessibilidade {\n  display: grid;\n  width: 2rem;\n  height: 2rem;\n  flex: 0 0 auto;\n  place-items: center;\n  border: 1px solid var(--cor-titulo);\n  border-radius: 50%;\n  background: #fff;\n  color: var(--cor-titulo);\n  font-size: 1.35rem;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.controle-acessibilidade {\n  min-height: 2.75rem;\n  padding: 0.55rem 0.75rem;\n  border: 2px solid var(--cor-titulo);\n  border-radius: 0.5rem;\n  background: #fff;\n  color: var(--cor-titulo);\n  font: inherit;\n  font-size: 0.8rem;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n}\n\n.controle-acessibilidade[aria-pressed=\"true\"] {\n  background: var(--cor-titulo);\n  color: #fff;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Acessibilidade, { className: "Acessibilidade", filePath: "src/app/acessibilidade/acessibilidade.ts", lineNumber: 14 }); })();
