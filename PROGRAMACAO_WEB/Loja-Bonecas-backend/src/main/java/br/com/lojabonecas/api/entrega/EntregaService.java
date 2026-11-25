package br.com.lojabonecas.api.entrega;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.math.BigDecimal;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
public class EntregaService {
    private final RestClient client = RestClient.create();

    public record ViaCepResposta(String cep, String logradouro, String complemento, String bairro,
            String localidade, String uf, String erro) {}
    public record EnderecoCep(String cep, String logradouro, String bairro, String cidade, String uf) {}
    public record FreteResposta(String uf, String regiao, BigDecimal valor) {}

    private static final Map<String, BigDecimal> TARIFAS = Map.of(
            "NORTE", new BigDecimal("34.90"), "NORDESTE", new BigDecimal("29.90"),
            "CENTRO-OESTE", new BigDecimal("24.90"), "SUDESTE", new BigDecimal("14.90"),
            "SUL", new BigDecimal("19.90"));
    private static final Set<String> NORTE = Set.of("AC", "AP", "AM", "PA", "RO", "RR", "TO");
    private static final Set<String> NORDESTE = Set.of("AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE");
    private static final Set<String> CENTRO_OESTE = Set.of("DF", "GO", "MT", "MS");
    private static final Set<String> SUDESTE = Set.of("ES", "MG", "RJ", "SP");
    private static final Set<String> SUL = Set.of("PR", "RS", "SC");

    public EnderecoCep consultarCep(String cepInformado) {
        String cep = cepInformado == null ? "" : cepInformado.replaceAll("\\D", "");
        if (!cep.matches("\\d{8}")) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Digite um CEP com 8 números.");
        try {
            ViaCepResposta resposta = client.get().uri("https://viacep.com.br/ws/{cep}/json/", cep)
                    .retrieve().body(ViaCepResposta.class);
            if (resposta == null || "true".equalsIgnoreCase(resposta.erro()))
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "CEP não encontrado.");
            return new EnderecoCep(resposta.cep(), resposta.logradouro(), resposta.bairro(), resposta.localidade(), resposta.uf());
        } catch (RestClientException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Não foi possível consultar o CEP agora. Tente novamente.");
        }
    }

    public FreteResposta calcularFrete(String ufInformada) {
        String uf = ufInformada == null ? "" : ufInformada.trim().toUpperCase(Locale.ROOT);
        String regiao;
        if (NORTE.contains(uf)) regiao = "NORTE";
        else if (NORDESTE.contains(uf)) regiao = "NORDESTE";
        else if (CENTRO_OESTE.contains(uf)) regiao = "CENTRO-OESTE";
        else if (SUDESTE.contains(uf)) regiao = "SUDESTE";
        else if (SUL.contains(uf)) regiao = "SUL";
        else throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "UF inválida para calcular o frete.");
        return new FreteResposta(uf, regiao, TARIFAS.get(regiao));
    }
}
