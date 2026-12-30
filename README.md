# Forja — Calculadora de Encantamentos

Calculadora local para a bigorna do Minecraft Java. Projeto independente, não oficial.

## Publicar grátis no GitHub Pages

1. Crie um repositório público no GitHub (por exemplo, `forja`), inicializando com um README se desejar.
2. Extraia o ZIP. Na raiz do repositório, abra Add file > Upload files.
3. Arraste os arquivos EXTRAÍDOS e a pasta `downloads` para a área de upload. Não envie o ZIP inteiro e não crie uma pasta extra em torno dos arquivos.
4. Confirme que `index.html` está na raiz e que `downloads/Forja.exe` mantém esse caminho.
5. Clique em Commit changes. Se o README inicial já existir, mantenha o deste pacote ou substitua-o.
6. Em Settings > Pages, selecione Deploy from a branch, branch main, pasta / (root), e clique em Save.
7. Aguarde a publicação. O próprio painel Pages exibirá o link público, normalmente https://SEU-USUARIO.github.io/forja/.

## Novidade da versão 1.1.1
Níveis escolhidos por caixinhas; encantamentos com nível único são apresentados sem numeral.
Escolha os níveis atuais e finais e calcule upgrades, incluindo livros de nível igual para subir um nível. O histórico salva níveis personalizados.

## Estrutura e atualização

O manifesto e o service worker usam caminhos relativos e funcionam também se o repositório tiver outro nome. A presença de .nojekyll evita processamento Jekyll. O botão Baixar app (.exe) aponta para downloads/Forja.exe e inicia um download direto.

Para atualizar a Forja, substitua os arquivos necessários, mantendo a estrutura. Quando alterar a interface ou os scripts que ficam no cache offline, aumente a versão do cache em sw.js (por exemplo, v3 para v4).

Histórico e seleção de itens são armazenados localmente em cada navegador. O primeiro acesso requer conexão; o uso offline da calculadora é preparado pelo service worker em uma conexão HTTPS. O download do executável requer conexão.

## Versão Windows

Forja 1.1.1, portátil, Windows 64 bits. Edge/Chrome são utilizados para a janela própria do app; Opera GX é alternativa em janela convencional quando os anteriores não estão instalados.

O executável não tem assinatura digital certificada. O Windows ou navegador pode mostrar um alerta. Examine o arquivo com o Windows Security; não desative as proteções.

SHA-256 do executável: `6ea6accb57a3588fc4488f240ea25a7dad00dd65aaeaa79f830da0af6ad68712`

O repositório é público: confira se você tem direito de redistribuir todo o conteúdo antes de publicá-lo. A Forja não contém dados pessoais nem credenciais; o progresso permanece no seu navegador.
