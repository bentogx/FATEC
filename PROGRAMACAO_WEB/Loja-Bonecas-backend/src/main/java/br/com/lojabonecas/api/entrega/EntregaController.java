package br.com.lojabonecas.api.entrega;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/entrega")
public class EntregaController {
    private final EntregaService entrega;
    public EntregaController(EntregaService entrega) { this.entrega = entrega; }

    @GetMapping("/cep/{cep}")
    public EntregaService.EnderecoCep consultarCep(@PathVariable String cep) { return entrega.consultarCep(cep); }

    @GetMapping("/frete/{uf}")
    public EntregaService.FreteResposta calcularFrete(@PathVariable String uf) { return entrega.calcularFrete(uf); }
}
