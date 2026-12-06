package br.com.lojabonecas.api;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ApiIndexController {
    @GetMapping({"/", "/api"})
    public Map<String, Object> rotas() {
        return Map.of(
            "aplicacao", "API da Matharazzo Dolls",
            "rotas", List.of(
                Map.of("metodo", "GET", "caminho", "/api/produtos", "tabela", "produtos", "descricao", "Lista os produtos"),
                Map.of("metodo", "POST", "caminho", "/api/auth/cadastro", "tabela", "clientes", "descricao", "Cria conta com CPF e inicia sessão"),
                Map.of("metodo", "POST", "caminho", "/api/auth/login", "tabela", "clientes", "descricao", "Autentica e inicia sessão"),
                Map.of("metodo", "GET", "caminho", "/api/auth/ativo", "tabela", "clientes", "descricao", "Consulta nome, e-mail, CPF e nascimento da própria sessão autenticada"),
                Map.of("metodo", "POST", "caminho", "/api/auth/logout", "tabela", "clientes", "descricao", "Encerra a sessão"),
                Map.of("metodo", "POST", "caminho", "/api/pedidos", "tabela", "pedidos e itens_pedido", "descricao", "Registra pedido e atualiza estoque; exige login"),
                Map.of("metodo", "GET", "caminho", "/api/pedidos/meus", "tabela", "pedidos e itens_pedido", "descricao", "Lista os pedidos da sessão autenticada"),
                Map.of("metodo", "GET", "caminho", "/api/entrega/cep/{cep}", "tabela", "ViaCEP", "descricao", "Consulta logradouro, bairro, cidade e UF"),
                Map.of("metodo", "GET", "caminho", "/api/entrega/frete/{uf}", "tabela", "tarifa regional", "descricao", "Calcula estimativa de frete por região"),
                Map.of("metodo", "POST", "caminho", "/api/contato", "tabela", "mensagens_contato", "descricao", "Registra uma mensagem de contato")
            )
        );
    }
}
