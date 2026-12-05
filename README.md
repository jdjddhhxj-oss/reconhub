# ReconHub Studio V5 — GitHub Pages

Aplicação estática em HTML, CSS e JavaScript, sem dependências de build. Projetada para pesquisa de fontes públicas e auditoria autorizada de evidências importadas. Não realiza varreduras de hosts nem instala ferramentas pelo navegador.

## Publicar
1. Crie um repositório público no GitHub (por exemplo `reconhub`).
2. Extraia o ZIP e envie **os arquivos internos** para a raiz do repositório, incluindo `index.html`, `app.js`, `catalog.js`, `style.css` e `.nojekyll`. Não envie apenas o ZIP.
3. Em Settings → Pages → Build and deployment, escolha Deploy from a branch, `main` e `/(root)`. Clique Save.
4. A URL será `https://SEU-USUARIO.github.io/reconhub/` (ajuste para o nome real do repositório). Veja o status em Settings → Pages.

Documentação: https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Teste local
Com Python instalado, abra o terminal na pasta extraída e execute `python -m http.server 8000 --bind 127.0.0.1`. Abra http://localhost:8000. O site publicado não necessita de Python.

## Módulos
14 telas: dashboard, dorks, builder, knowledge base, CVE intelligence, escopo, evidências, SBOM, pipeline, metodologia, notas, ferramentas, utilidades, histórico/backup. Acervo herdado: 72 consultas, 11 operadores, 24 ferramentas, 20 guias e 28 tópicos.

## Dados e limitações
- Notas, favoritos, checklist, histórico e escopo são guardados no localStorage do navegador, sem criptografia ou sincronização. Não armazene segredos. Exporte o backup JSON e as notas Markdown antes de limpar dados. O backup é uma exportação, não há importador nesta versão.
- Os módulos locais de revisão não enviam evidências a servidores. Links externos e consultas CVE enviam as informações de pesquisa ao provedor indicado. EPSS/NVD usam APIs públicas por identificador; disponibilidade e CORS dependem dos provedores. CISA KEV e CVE.org são links de referência; não há consulta OSV automática nesta edição.
- O pipeline web integra HTTP, cloud e SBOM, não é a CLI da V4. Não há execução de ferramentas, crawler autônomo, revisão de arquivos locais, JWT ou análise estática Python no navegador. Utilize a V4 local para esses recursos. O SQLite da V4 não é importado automaticamente.
- A ausência de cabeçalhos e configurações autodeclaradas são itens para revisão, não vulnerabilidades confirmadas. Use o hub somente dentro do escopo autorizado.
- O catálogo é uma adaptação dos dados da V4, com links para as respectivas fontes. Referências: https://payloadplayground.com/cheatsheets/osint-recon e https://mavericknerd.github.io/knowledgebase/BugBountyRecon/.
