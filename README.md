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

## Novidade da versão 1.1.2
Download com nome de versão (Forja-1.1.2.exe), atualização online prioritária e versão sempre visível no site e no app. O caminho antigo downloads/Forja.exe permanece como compatibilidade.
Níveis escolhidos por caixinhas; encantamentos com nível único são apresentados sem numeral.
Escolha os níveis atuais e finais e calcule upgrades, incluindo livros de nível igual para subir um nível. O histórico salva níveis personalizados.

## Estrutura e atualização

O manifesto e o service worker usam caminhos relativos e funcionam também se o repositório tiver outro nome. A presença de .nojekyll evita processamento Jekyll. O botão Baixar app (.exe) aponta para downloads/Forja-1.1.2.exe e inicia um download direto.

Para atualizar a Forja, substitua os arquivos necessários, mantendo a estrutura. Quando alterar a interface ou os scripts que ficam no cache offline, aumente a versão do cache em sw.js (por exemplo, v4 para v5).

Histórico e seleção de itens são armazenados localmente em cada navegador. O primeiro acesso requer conexão; o uso offline da calculadora é preparado pelo service worker em uma conexão HTTPS. O download do executável requer conexão.

## Versão Windows

Forja 1.1.2, portátil, Windows 64 bits. Edge/Chrome são utilizados para a janela própria do app; Opera GX é alternativa em janela convencional quando os anteriores não estão instalados.

O executável não tem assinatura digital certificada. O Windows ou navegador pode mostrar um alerta. Examine o arquivo com o Windows Security; não desative as proteções.

SHA-256 do executável: `d41528653d1b34caba82a9119c4b3fca874af8d3738d027ffe8dc2469cf7d9cd`

O repositório é público: confira se você tem direito de redistribuir todo o conteúdo antes de publicá-lo. A Forja não contém dados pessoais nem credenciais; o progresso permanece no seu navegador.
