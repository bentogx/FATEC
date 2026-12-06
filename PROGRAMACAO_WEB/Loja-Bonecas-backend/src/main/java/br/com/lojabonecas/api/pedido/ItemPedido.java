package br.com.lojabonecas.api.pedido;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name="itens_pedido")
public class ItemPedido {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="pedido_id", nullable=false) private Pedido pedido;
    @Column(nullable=false) private Long produtoId;
    @Column(nullable=false, length=120) private String nomeProduto;
    @Column(nullable=false) private Integer quantidade;
    @Column(nullable=false, precision=10, scale=2) private BigDecimal precoUnitario;
    protected ItemPedido() {}
    public ItemPedido(Long produtoId, String nomeProduto, Integer quantidade, BigDecimal precoUnitario) {
        this.produtoId=produtoId; this.nomeProduto=nomeProduto; this.quantidade=quantidade; this.precoUnitario=precoUnitario;
    }
    public Long getProdutoId() { return produtoId; }
    public String getNomeProduto() { return nomeProduto; }
    public Integer getQuantidade() { return quantidade; }
    public BigDecimal getPrecoUnitario() { return precoUnitario; }
    void setPedido(Pedido pedido) { this.pedido=pedido; }
}
