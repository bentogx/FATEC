package br.com.lojabonecas.api.pedido;

import br.com.lojabonecas.api.cliente.*;
import br.com.lojabonecas.api.produto.*;
import br.com.lojabonecas.api.entrega.EntregaService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {
    private final PedidoRepository pedidos; private final ClienteRepository clientes; private final ProdutoRepository produtos; private final EntregaService entrega;
    public PedidoController(PedidoRepository pedidos, ClienteRepository clientes, ProdutoRepository produtos, EntregaService entrega) {
        this.pedidos=pedidos; this.clientes=clientes; this.produtos=produtos; this.entrega=entrega;
    }
    public record ItemRequest(@NotNull Long produtoId, @NotNull @Min(1) @Max(99) Integer quantidade) {}
    public record EnderecoRequest(@NotBlank @Pattern(regexp="[0-9.\\- ]{8,10}") String cep,
            @NotBlank @Size(max=20) String numero, @Size(max=120) String complemento) {}
    public record PedidoRequest(@NotEmpty @Valid List<ItemRequest> itens, @NotNull @Valid EnderecoRequest endereco) {}
    public record PedidoResponse(Long id, BigDecimal subtotal, BigDecimal frete, BigDecimal total, String status) {}
    public record ItemHistoricoResponse(Long produtoId, String nome, Integer quantidade,
            BigDecimal precoUnitario, BigDecimal subtotal) {}
    public record PedidoHistoricoResponse(Long id, String criadoEm, String status, BigDecimal subtotal,
            BigDecimal frete, BigDecimal total, String endereco, List<ItemHistoricoResponse> itens) {}

    @GetMapping
    @Transactional(readOnly = true)
    public List<PedidoHistoricoResponse> meus(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || !(session.getAttribute("clienteId") instanceof Long clienteId)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Faça login para ver seus pedidos.");
        }

        return pedidos.buscarHistoricoDoCliente(clienteId).stream()
                .map(pedido -> {
                    List<ItemHistoricoResponse> itens = pedido.getItens().stream()
                            .map(item -> new ItemHistoricoResponse(item.getProdutoId(), item.getNomeProduto(),
                                    item.getQuantidade(), item.getPrecoUnitario(),
                                    item.getPrecoUnitario().multiply(BigDecimal.valueOf(item.getQuantidade()))))
                            .toList();
                    BigDecimal subtotal = itens.stream().map(ItemHistoricoResponse::subtotal)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);
                    String endereco = String.join(", ", List.of(pedido.getLogradouro(), pedido.getNumero(),
                            pedido.getBairro(), pedido.getCidade() + " - " + pedido.getUf(), pedido.getCep())
                            .stream().filter(parte -> parte != null && !parte.isBlank()).toList());
                    if (pedido.getComplemento() != null && !pedido.getComplemento().isBlank()) {
                        endereco += " — " + pedido.getComplemento();
                    }
                    return new PedidoHistoricoResponse(pedido.getId(), pedido.getCriadoEm().toString(),
                            pedido.getStatus(), subtotal, pedido.getFrete(), pedido.getTotal(), endereco, itens);
                })
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public PedidoResponse criar(@Valid @RequestBody PedidoRequest dados, HttpServletRequest request) {
        HttpSession session=request.getSession(false);
        if (session == null || !(session.getAttribute("clienteId") instanceof Long clienteId))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Faça login para finalizar a compra.");
        Cliente cliente=clientes.findById(clienteId).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        EntregaService.EnderecoCep endereco=entrega.consultarCep(dados.endereco().cep());
        EntregaService.FreteResposta cotacao=entrega.calcularFrete(endereco.uf());
        Map<Long,Integer> quantidades=new LinkedHashMap<>();
        for (ItemRequest item : dados.itens()) quantidades.merge(item.produtoId(), item.quantidade(), Integer::sum);
        String numero=dados.endereco().numero().trim();
        if (numero.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe o número do endereço.");
        Pedido pedido=new Pedido(cliente, endereco.cep().replaceAll("\\D", ""),
                endereco.logradouro() == null ? "" : endereco.logradouro(), numero,
                dados.endereco().complemento() == null ? "" : dados.endereco().complemento().trim(),
                endereco.bairro() == null ? "" : endereco.bairro(), endereco.cidade(), endereco.uf(), cotacao.valor());
        BigDecimal subtotal=BigDecimal.ZERO;
        for (var item : quantidades.entrySet()) {
            Produto produto=produtos.buscarParaPedido(item.getKey()).orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Produto não encontrado."));
            if (produto.getEstoque() < item.getValue()) throw new ResponseStatusException(HttpStatus.CONFLICT, "Estoque insuficiente para " + produto.getNome() + ".");
            produto.setEstoque(produto.getEstoque()-item.getValue());
            pedido.adicionar(new ItemPedido(produto.getId(), produto.getNome(), item.getValue(), produto.getPreco()));
            subtotal=subtotal.add(produto.getPreco().multiply(BigDecimal.valueOf(item.getValue())));
        }
        pedido.setTotal(subtotal.add(cotacao.valor()));
        Pedido salvo=pedidos.save(pedido);
        return new PedidoResponse(salvo.getId(), subtotal, salvo.getFrete(), salvo.getTotal(), salvo.getStatus());
    }
}
