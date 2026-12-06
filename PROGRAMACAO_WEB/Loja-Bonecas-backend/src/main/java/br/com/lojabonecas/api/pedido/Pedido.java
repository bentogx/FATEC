package br.com.lojabonecas.api.pedido;

import br.com.lojabonecas.api.cliente.Cliente;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="pedidos")
public class Pedido {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false, fetch=FetchType.LAZY) @JoinColumn(name="cliente_id", nullable=false) private Cliente cliente;
    @Column(nullable=false, precision=12, scale=2) private BigDecimal total;
    @Column(nullable=false, precision=8, scale=2) private BigDecimal frete;
    @Column(nullable=false, length=8) private String cep;
    @Column(nullable=false, length=120) private String logradouro;
    @Column(nullable=false, length=20) private String numero;
    @Column(length=120) private String complemento;
    @Column(nullable=false, length=100) private String bairro;
    @Column(nullable=false, length=100) private String cidade;
    @Column(nullable=false, length=2) private String uf;
    @Column(nullable=false, length=20) private String status = "RECEBIDO";
    @Column(nullable=false) private LocalDateTime criadoEm = LocalDateTime.now();
    @OneToMany(mappedBy="pedido", cascade=CascadeType.ALL, orphanRemoval=true) private List<ItemPedido> itens = new ArrayList<>();
    protected Pedido() {}
    public Pedido(Cliente cliente, String cep, String logradouro, String numero, String complemento,
            String bairro, String cidade, String uf, BigDecimal frete) {
        this.cliente=cliente; this.cep=cep; this.logradouro=logradouro; this.numero=numero;
        this.complemento=complemento; this.bairro=bairro; this.cidade=cidade; this.uf=uf; this.frete=frete;
    }
    public void adicionar(ItemPedido item) { itens.add(item); item.setPedido(this); }
    public Long getId() { return id; }
    public String getCep() { return cep; }
    public String getLogradouro() { return logradouro; }
    public String getNumero() { return numero; }
    public String getComplemento() { return complemento; }
    public String getBairro() { return bairro; }
    public String getCidade() { return cidade; }
    public String getUf() { return uf; }
    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total=total; }
    public BigDecimal getFrete() { return frete; }
    public String getStatus() { return status; }
    public LocalDateTime getCriadoEm() { return criadoEm; }
    public List<ItemPedido> getItens() { return itens; }
}
