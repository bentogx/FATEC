package br.com.lojabonecas.api.cliente;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "clientes", uniqueConstraints = {
        @UniqueConstraint(name = "uk_clientes_email", columnNames = "email"),
        @UniqueConstraint(name = "uk_clientes_cpf", columnNames = "cpf")
})
public class Cliente {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(nullable = false, length = 190) private String email;
    @Column(nullable = false, length = 11) private String cpf;
    @Column(nullable = false) private LocalDate dataNascimento;
    @Column(nullable = false, length = 100) private String senhaHash;
    @Column(nullable = false) private LocalDateTime criadoEm = LocalDateTime.now();

    protected Cliente() {}
    public Cliente(String nome, String email, String cpf, LocalDate dataNascimento, String senhaHash) {
        this.nome = nome; this.email = email; this.cpf = cpf; this.dataNascimento = dataNascimento; this.senhaHash = senhaHash;
    }
    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getEmail() { return email; }
    public String getCpf() { return cpf; }
    public LocalDate getDataNascimento() { return dataNascimento; }
    public String getSenhaHash() { return senhaHash; }
}
