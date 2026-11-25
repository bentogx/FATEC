package br.com.lojabonecas.api.contato;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="mensagens_contato")
public class MensagemContato {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=120) private String nome;
    @Column(nullable=false,length=190) private String email;
    @Column(nullable=false,length=3000) private String mensagem;
    @Column(nullable=false) private LocalDateTime criadaEm=LocalDateTime.now();
    protected MensagemContato() {}
    public MensagemContato(String nome,String email,String mensagem){this.nome=nome;this.email=email;this.mensagem=mensagem;}
}
