# Loja de Bonecas — Backend

API Spring Boot ligada ao MySQL local e consumida pelo projeto Angular `Loja-Bonecas`.

## Banco de dados

A API usa o banco novo `loja_bonecas` em `localhost:3306`. Na primeira inicialização, cria o banco e as tabelas se ainda não existirem. A carga inicial inclui os cinco produtos cadastrados na vitrine Angular e só roda quando a tabela estiver vazia. Ela não lê nem importa dados do `web10`.

Defina a senha do MySQL na janela do PowerShell antes de iniciar a API. Para digitá-la sem exibi-la na tela, rode estas linhas na pasta do backend:

```powershell
$senhaSegura = Read-Host "Senha do MySQL root" -AsSecureString
$ponteiro = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($senhaSegura)
$env:DB_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ponteiro)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ponteiro)
.\mvnw.cmd spring-boot:run
```

A API inicia em `http://localhost:8081`. Para encerrar, pressione `Ctrl+C` na janela do PowerShell.

## Produtos

O catálogo editável fica no início de `Loja-Bonecas/src/app/produtos/produtos.html`, entre os marcadores `CATALOGO_PRODUTOS_INICIO` e `CATALOGO_PRODUTOS_FIM`. Edite os produtos ali usando JSON e reinicie a API: ao iniciar, ela lê esse bloco e cria/atualiza os registros no MySQL. O campo `codigo` é numérico, sequencial e único. Para adicionar uma boneca, copie um objeto da lista, use o próximo número e altere os campos; coloque as fotos em `Loja-Bonecas/public/produtos` e informe caminhos iniciados por `/produtos/`.

O estoque do HTML é usado como quantidade inicial quando um produto é criado. Depois disso, o banco mantém o estoque real e desconta os pedidos, para que reiniciar a API não devolva unidades já vendidas. Nome, descrição, preço e fotos continuam sincronizados do HTML na inicialização.

Se a pasta do frontend estiver em outro local, inicie a API com `CATALOGO_PRODUTOS_HTML` apontando para o arquivo `produtos.html` (ou configure `catalogo.produtos.html` em `application.properties`).

- `GET /api/produtos` — lista produtos
- `GET /api/produtos/{id}` — busca um produto
- `POST /api/produtos` — cadastra
- `PUT /api/produtos/{id}` — atualiza
- `DELETE /api/produtos/{id}` — exclui

Os caminhos das fotos são servidos pelo frontend Angular em `Loja-Bonecas/public/produtos`.

## Contas, pedidos e contato

O Hibernate cria/atualiza as tabelas `clientes`, `pedidos`, `itens_pedido` e `mensagens_contato` no mesmo banco `loja_bonecas`.

- `POST /api/auth/cadastro` — cria uma conta com nome, e-mail, CPF, data de nascimento e senha. O CPF passa por validação de dígitos e a senha é armazenada com BCrypt. O cadastro já inicia a sessão.
- `POST /api/auth/login` — autentica com e-mail e senha.
- `GET /api/auth/ativo` — retorna os dados da própria sessão (nome, e-mail, CPF e data de nascimento); exige login.
- `POST /api/auth/logout` — encerra a sessão.
- `POST /api/pedidos` — grava pedido para a conta autenticada e desconta o estoque. Envie `{ "itens": [{ "produtoId": 1, "quantidade": 2 }], "endereco": { "cep": "01001-000", "numero": "10", "complemento": "Apto 2" } }`; o backend consulta os preços e o endereço e calcula o frete.
- `GET /api/pedidos/meus` — lista os pedidos e itens da conta autenticada; a página “Meus pedidos” usa essa rota.
- `GET /api/entrega/cep/{cep}` — consulta logradouro, bairro, cidade e UF pelo ViaCEP.
- `GET /api/entrega/frete/{uf}` — informa a estimativa regional de frete.
- `POST /api/contato` — grava mensagens enviadas pelo formulário.

O pedido salva CEP, endereço, número e complemento, além do frete calculado no servidor. As tarifas são estimativas fixas por região (Norte R$ 34,90; Nordeste R$ 29,90; Centro-Oeste R$ 24,90; Sudeste R$ 14,90; Sul R$ 19,90), não uma cotação de transportadora. O login usa sessão HTTP e cookie do navegador; CPF, hash da senha e identificador do cliente não são devolvidos pela API pública. O formulário de contato registra a mensagem no banco, mas não envia e-mail automaticamente. O fluxo de pedido ainda não processa pagamento.
