package br.com.lojabonecas.api.produto;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/** Imports the editable catalog block from the Angular HTML into the product database. */
@Component
public class CargaInicialProdutos implements CommandLineRunner {
    private static final Pattern CATALOGO = Pattern.compile(
            "CATALOGO_PRODUTOS_INICIO\\s*(.*?)\\s*CATALOGO_PRODUTOS_FIM", Pattern.DOTALL);

    private final ProdutoRepository repository;
    private final ObjectMapper objectMapper;
    private final Path arquivoCatalogo;

    public CargaInicialProdutos(
            ProdutoRepository repository,
            ObjectMapper objectMapper,
            @Value("${catalogo.produtos.html:../Loja-Bonecas/src/app/produtos/produtos.html}") String arquivoCatalogo) {
        this.repository = repository;
        this.objectMapper = objectMapper;
        this.arquivoCatalogo = Path.of(arquivoCatalogo);
    }

    @Override
    @Transactional
    public void run(String... args) throws IOException {
        if (!Files.exists(arquivoCatalogo)) {
            if (repository.count() == 0) {
                throw new IllegalStateException("Catálogo HTML não encontrado: " + arquivoCatalogo.toAbsolutePath());
            }
            return;
        }

        String html = Files.readString(arquivoCatalogo);
        Matcher matcher = CATALOGO.matcher(html);
        if (!matcher.find()) {
            throw new IllegalStateException("Bloco CATALOGO_PRODUTOS_INICIO/FIM não encontrado em " + arquivoCatalogo.toAbsolutePath());
        }

        JsonNode catalogo = objectMapper.readTree(matcher.group(1));
        if (!catalogo.isArray()) throw new IllegalStateException("O catálogo no HTML precisa ser uma lista JSON.");

        int importados = 0;
        for (JsonNode item : catalogo) {
            Produto produto = converter(item);
            Produto existente = repository.findByCodigo(produto.getCodigo())
                    .or(() -> repository.findFirstByNomeIgnoreCase(produto.getNome()))
                    .orElse(null);

            if (existente == null) {
                repository.save(produto);
            } else {
                existente.setCodigo(produto.getCodigo());
                existente.setNome(produto.getNome());
                existente.setDescricao(produto.getDescricao());
                existente.setPreco(produto.getPreco());
                existente.setImagens(produto.getImagens());
                // O estoque existente é mantido: os pedidos diminuem esse valor no banco.
                repository.save(existente);
            }
            importados++;
        }
        System.out.println("Catálogo do HTML sincronizado com o banco: " + importados + " produto(s).");
    }

    private Produto converter(JsonNode item) {
        Produto produto = new Produto();
        produto.setCodigo(obrigatorioCodigo(item));
        produto.setNome(obrigatorioTexto(item, "nome"));
        produto.setDescricao(obrigatorioTexto(item, "descricao"));

        JsonNode preco = item.get("preco");
        JsonNode estoque = item.get("estoque");
        if (preco == null || !preco.isNumber() || preco.decimalValue().signum() < 0) {
            throw new IllegalStateException("Preço inválido no produto " + produto.getCodigo());
        }
        if (estoque == null || !estoque.canConvertToInt() || estoque.intValue() < 0) {
            throw new IllegalStateException("Estoque inicial inválido no produto " + produto.getCodigo());
        }
        produto.setPreco(preco.decimalValue().setScale(2, RoundingMode.HALF_UP));
        produto.setEstoque(estoque.intValue());

        List<FotoProduto> imagens = new ArrayList<>();
        JsonNode listaImagens = item.path("imagens");
        if (!listaImagens.isArray()) throw new IllegalStateException("Imagens inválidas no produto " + produto.getCodigo());
        for (JsonNode imagem : listaImagens) {
            FotoProduto foto = new FotoProduto();
            foto.setSrc(obrigatorioTexto(imagem, "src"));
            foto.setReferencia(imagem.path("referencia").asBoolean(false));
            imagens.add(foto);
        }
        produto.setImagens(imagens);
        return produto;
    }

    private String obrigatorioTexto(JsonNode objeto, String campo) {
        JsonNode valor = objeto.get(campo);
        if (valor == null || !valor.isTextual() || valor.asText().isBlank()) {
            throw new IllegalStateException("Campo '" + campo + "' ausente ou inválido no catálogo HTML.");
        }
        return valor.asText().trim();
    }

    private String obrigatorioCodigo(JsonNode item) {
        JsonNode codigo = item.get("codigo");
        if (codigo == null || (!codigo.isIntegralNumber() && !codigo.isTextual())) {
            throw new IllegalStateException("O código do produto deve ser um número inteiro.");
        }
        String valor = codigo.asText().trim();
        if (!valor.matches("[1-9][0-9]*")) {
            throw new IllegalStateException("O código do produto deve ser um número inteiro positivo.");
        }
        return valor;
    }
}
