package br.com.lojabonecas.api.pedido;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    @Query("""
            select distinct p
            from Pedido p left join fetch p.itens
            where p.cliente.id = :clienteId
            order by p.criadoEm desc
            """)
    List<Pedido> buscarHistoricoDoCliente(@Param("clienteId") Long clienteId);
}
