package br.com.lojabonecas.api.contato;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/contato")
public class ContatoController {
    private final ContatoRepository repository;
    public ContatoController(ContatoRepository repository){this.repository=repository;}
    public record ContatoRequest(@NotBlank @Size(max=120) String nome,@NotBlank @Email @Size(max=190) String email,@NotBlank @Size(max=3000) String mensagem){}
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Map<String,String> enviar(@Valid @RequestBody ContatoRequest dados){
        repository.save(new MensagemContato(dados.nome().trim(),dados.email().trim().toLowerCase(),dados.mensagem().trim()));
        return Map.of("mensagem","Mensagem recebida.");
    }
}
