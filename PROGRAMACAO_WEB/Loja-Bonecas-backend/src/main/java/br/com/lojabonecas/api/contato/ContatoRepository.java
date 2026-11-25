package br.com.lojabonecas.api.contato;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ContatoRepository extends JpaRepository<MensagemContato,Long> {}
