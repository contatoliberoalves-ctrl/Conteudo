# NFC-e de verdade na plataforma Gran Dooces

Como funciona: o botão **Emitir NFC-e** do pedido monta a nota e chama, pelo conector Supabase do Claude, a função `gd.emitir_nfce` do banco. Essa função manda a nota para a **Focus NFe**, que assina com o certificado da loja e transmite para a Sefaz-PE. A resposta (número, chave, link do DANFCe) volta para o pedido.

O token da Focus fica só no Vault do Supabase. Ele nunca vai para a página, para o chat nem para este repositório (que é público).

## O que só a loja pode fazer

1. **Inscrição estadual (CACEPE)** na Sefaz-PE. A NF-e e a NFC-e exigem CNPJ ativo e inscrição no CACEPE. Se a Gran Dooces é MEI e ainda não tem a inscrição, o contador resolve.
2. **Credenciamento para NFC-e e CSC** na Sefaz-PE. O CSC é o código que gera o QR Code da nota. Pegue o de homologação (teste) e o de produção, cada um com seu ID.
3. **Certificado digital e-CNPJ A1**: arquivo `.pfx` com senha. A Focus não aceita o A3 (cartão ou token USB).
4. **Conta na Focus NFe**: o plano "Retail (NFCe)" custava R$ 62,90/mês, com 500 NFC-e e 30 dias grátis (site em dez/2026). No painel, cadastre a empresa:
   - certificado;
   - CSC e ID do token de homologação e de produção;
   - regime tributário (MEI ou Simples Nacional);
   - NFC-e habilitada.
5. **Contador**: confirme o NCM dos produtos, o CFOP (padrão 5102) e o CSOSN (padrão 102). Esses três campos ficam em Ajustes.

## Ligar o Supabase (uma vez)

1. No projeto Supabase escolhido, abra o **SQL Editor** e rode o arquivo `supabase.sql` desta pasta. Ele cria o schema `gd`, a tabela `gd.nfce` e as funções.
2. Ainda no SQL Editor, guarde o token de **homologação** da Focus. Digite o token direto ali, nunca no chat:
   ```sql
   select vault.create_secret('COLE_O_TOKEN_AQUI', 'focus_token_homologacao');
   ```
   Quando for emitir valendo, faça o mesmo com o token de produção, usando o nome `focus_token_producao`.

## Na plataforma

1. Em **Ajustes**, preencha o CNPJ da loja e os campos de **Nota fiscal (NFC-e)**: ambiente, NCM, CFOP, CSOSN, IE e o **ref do projeto Supabase** (o código da URL do painel, `supabase.com/dashboard/project/<ref>`).
2. Toque em **Testar conexão**. O Claude pede para a página usar o conector Supabase: permita.
3. Abra um pedido salvo e toque em **Emitir NFC-e de teste**. Confira o DANFCe e os valores.
4. Com tudo certo, mude o ambiente para **Valendo**. Daí em diante, cada emissão pede uma confirmação.

## Regras da nota montada

- Itens com preço zero (brindes) ficam fora da nota.
- O desconto e a taxa de entrega são rateados entre os itens. Pedido com entrega sai com presença "4" (entrega em domicílio) e frete por conta do emitente.
- Formas de pagamento:
  - Pix: 17;
  - dinheiro: 01;
  - crédito: 03, sem integração com a maquininha;
  - débito: 04, sem integração com a maquininha.
- CPF ou CNPJ do cliente é opcional; se preenchido, sai na nota.
- **Cancelamento** (até 30 minutos depois da emissão): pelo painel da Focus NFe. A plataforma ainda não cancela.
