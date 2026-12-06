package br.com.lojabonecas.api.auth;

import br.com.lojabonecas.api.cliente.Cliente;
import br.com.lojabonecas.api.cliente.ClienteRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.Map;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final ClienteRepository clientes;
    private final PasswordEncoder encoder;
    public AuthController(ClienteRepository clientes, PasswordEncoder encoder) { this.clientes = clientes; this.encoder = encoder; }

    public record CadastroRequest(@NotBlank @Size(max=120) String nome, @NotBlank @Email @Size(max=190) String email,
            @NotBlank String cpf, @NotNull @Past LocalDate dataNascimento, @NotBlank @Size(min=8,max=72) String senha) {}
    public record LoginRequest(@NotBlank @Email String email, @NotBlank String senha) {}
    public record ClienteResponse(Long id, String nome, String email) {
        static ClienteResponse de(Cliente c) { return new ClienteResponse(c.getId(), c.getNome(), c.getEmail()); }
    }
    public record PerfilResponse(Long id, String nome, String email, String cpf, LocalDate dataNascimento) {
        static PerfilResponse de(Cliente c) {
            return new PerfilResponse(c.getId(), c.getNome(), c.getEmail(), c.getCpf(), c.getDataNascimento());
        }
    }

    @GetMapping("/cadastro")
    public Map<String, String> orientacaoCadastro() {
        return Map.of("mensagem", "Rota de cadastro ativa. Para criar a conta, preencha o formulário da loja.",
                "tela", "http://localhost:4200/cadastro", "envio", "POST /api/auth/cadastro");
    }

    @GetMapping("/login")
    public Map<String, String> orientacaoLogin() {
        return Map.of("mensagem", "Rota de login ativa. Para entrar, preencha o formulário da loja.",
                "tela", "http://localhost:4200/login", "envio", "POST /api/auth/login");
    }

    @PostMapping("/cadastro")
    @ResponseStatus(HttpStatus.CREATED)
    public ClienteResponse cadastrar(@Valid @RequestBody CadastroRequest dados, HttpServletRequest request) {
        String email = dados.email().trim().toLowerCase();
        String cpf = CpfValidator.normalizar(dados.cpf());
        if (!CpfValidator.valido(cpf)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "CPF inválido.");
        if (clientes.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT, "Este e-mail já está cadastrado.");
        if (clientes.existsByCpf(cpf)) throw new ResponseStatusException(HttpStatus.CONFLICT, "Este CPF já está cadastrado.");
        Cliente cliente = clientes.save(new Cliente(dados.nome().trim(), email, cpf, dados.dataNascimento(), encoder.encode(dados.senha())));
        autenticar(request, cliente);
        return ClienteResponse.de(cliente);
    }

    @PostMapping("/login")
    public ClienteResponse login(@Valid @RequestBody LoginRequest dados, HttpServletRequest request) {
        Cliente cliente = clientes.findByEmail(dados.email().trim().toLowerCase())
                .filter(c -> encoder.matches(dados.senha(), c.getSenhaHash()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou senha incorretos."));
        autenticar(request, cliente);
        return ClienteResponse.de(cliente);
    }

    @GetMapping("/ativo")
    public PerfilResponse atual(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || !(session.getAttribute("clienteId") instanceof Long id))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Faça login para continuar.");
        Cliente cliente = clientes.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        return PerfilResponse.de(cliente);
    }

    @PostMapping("/logout")
    public Map<String, String> logout(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session != null) session.invalidate();
        return Map.of("mensagem", "Sessão encerrada.");
    }

    private void autenticar(HttpServletRequest request, Cliente cliente) {
        HttpSession session = request.getSession(true);
        request.changeSessionId();
        session.setAttribute("clienteId", cliente.getId());
    }
}

@Configuration
class SenhaConfig {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
}
