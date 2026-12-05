# ReconHub Studio V6.2 — Navy Edition

Tema azul-marinho e cinza-azulado, interface discreta, dashboard com indicadores organizados, navegação refinada, modo claro e escuro. Mantém os recursos da V6 e o armazenamento das versões anteriores.

Workspace de pesquisa pública e auditoria de ambientes próprios/autorizados. HTML, CSS e JavaScript estáticos, sem dependências de build. Mantém os 14 módulos e o armazenamento da V5, acrescentando 4 telas. Nenhum módulo executa varredura de alvos ou comandos externos automaticamente.

## Acessar

- Site (quando GitHub Pages estiver habilitado): https://jdjddhhxj-oss.github.io/reconhub/
- Configuração: https://github.com/jdjddhhxj-oss/reconhub/settings/pages — Deploy from a branch, main, /(root), Save.
- Download Windows: https://github.com/jdjddhhxj-oss/reconhub/archive/refs/heads/main.zip

## V6

| Módulo | Implementação |
|---|---|
| Dashboard PRO | 6 indicadores, busca universal, atividade, progresso e Ctrl+K |
| Dork Library | 15.001.000 consultas disponíveis: 1.000 anteriores + 15.000.000 modelos virtuais; filtros, paginação, favoritos, JSON por página, links de busca |
| Tool Center | 300 referências distintas de software (segurança, análise, desenvolvimento seguro, infraestrutura, testes, monitoramento, utilidades) |
| Online Tools | 41 recursos curados, categorias e descoberta por links |
| Wiki | 20 guias, 28 tópicos, 72 temas no mapa de estudo e criação de notas |
| CVE Intelligence | NVD, EPSS, CISA KEV por CVE individual e OSV por pacote/versão exata; histórico, exportação |
| Pipeline | Etapas locais reordenáveis por drag-and-drop ou botões; modelos e resultados JSON |
| Notes PRO | Filtros de projeto/status, edição, prévia Markdown básica segura, exportação |
| Knowledge Graph | Até 20 notas e 28 relações de projeto, tags e CVEs; SVG e exportação |
| AI Assistant | Gerador de prompts no Pages; inferência opcional via Ollama no desktop |
| PWA | Manifesto, ícone, service worker e cache dos arquivos estáticos |
| Desktop | Launcher Windows e servidor Python em 127.0.0.1:8765; não é um EXE |

O índice virtual V6.2 combina 100 temas × 25 fontes de documentação × 10 tipos de conteúdo × 5 modos × 120 meses (2017–2026), totalizando 15.000.000 novos modelos. Os 1.000 registros anteriores ficam em uma coleção separada; favoritos antigos são preservados. São consultas geradas sob demanda, não resultados encontrados ou validados. Apenas 24 registros são carregados por página, com salto direto e exportação da página ou favoritos. Os filtros por tema/categoria, fonte, tipo, formato e data funcionam sem percorrer milhões de registros. A busca universal continua cobrindo o acervo anterior; a busca especializada cobre o índice virtual. Nenhuma pesquisa é enviada automaticamente. Os modelos podem retornar resultados vazios e os operadores variam entre buscadores. Os 300 projetos têm URLs distintas no catálogo; a disponibilidade e manutenção de cada link não foram verificadas individualmente. O catálogo contém utilitários de engenharia além de ferramentas de cibersegurança. A biblioteca evita consultas direcionadas a credenciais e arquivos confidenciais de terceiros.

## Windows

1. Instale Python 3.10+.
2. Extraia o ZIP inteiro.
3. Execute INICIAR_WINDOWS.cmd ou, no terminal, python desktop.py.
4. Abra http://127.0.0.1:8765/ se não abrir automaticamente. Para encerrar use Ctrl+C.

O launcher serve apenas arquivos estáticos permitidos no loopback. Não instala dependências, ferramentas de auditoria ou modelos automaticamente. É possível instalar a PWA pelo navegador, se suportado.

### IA opcional

Instale Ollama por https://ollama.com/ e inicie o serviço local. Instale separadamente um modelo de sua escolha (por exemplo, llama3.2). No módulo AI Assistant informe o nome do modelo, revise a pergunta e clique em Executar IA local. O servidor encaminha exclusivamente para http://127.0.0.1:11434/api/chat, sem proxy remoto ou redirecionamentos. As respostas do modelo podem estar incorretas; valide em documentação oficial. Não inclua segredos nas perguntas. No GitHub Pages, use apenas o gerador de prompts.

## Offline e dados

O cache é limitado aos assets estáticos do aplicativo. A primeira visita necessita conexão; buscas externas e consultas CVE também. A instalação depende do navegador. Notas, favoritos, escopo e metodologia preservam a chave localStorage da V5, enquanto a V6 usa uma chave adicional para tema, CVEs e workflows. Web e desktop têm origens separadas. Não há sincronização, criptografia ou importador automático de backup. Exporte JSON/Markdown regularmente. Dados locais não são enviados a serviços externos, exceto informações que o usuário explicitamente consulta nos provedores ou envia à IA local.

## Limitações

- As APIs podem bloquear requisições por CORS ou limites de uso; fontes indisponíveis são identificadas sem simular resultados.
- CVSS, EPSS e KEV são indicadores, não confirmação de vulnerabilidade no ativo.
- O pipeline visual é sequencial e reordenável, não um editor DAG com ramificações e execução de comandos.
- Prévia Markdown básica (títulos, listas simples, blocos de código); não renderiza HTML.
- A edição Windows é uma aplicação web local, não um instalador nativo.
- Não inclua credenciais, chaves privadas ou dados confidenciais no repositório público.
- Testes de navegador, APIs reais, instalação Windows e inferência local exigem validação no ambiente final.

## Referências

- https://payloadplayground.com/cheatsheets/osint-recon
- https://mavericknerd.github.io/knowledgebase/BugBountyRecon/
- https://owasp.org/www-project-web-security-testing-guide/
- https://google.github.io/osv.dev/post-v1-query/
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/


## Telegram Recon Search

No GitHub Pages, abra o módulo no menu: gere pesquisas site:t.me em cinco buscadores, exporte a configuração do Actor, ou importe o dataset JSON da Apify. Filtre canais/grupos, inscritos e texto; remova duplicatas e exporte CSV/JSON. A busca gratuita abre os mecanismos externos; não coleta automaticamente. A importação verifica o formato, não a disponibilidade online.

Para execução automática opcional no Windows, configure a variável de ambiente APIFY_TOKEN em um terminal privado (não salve o token no código ou no GitHub). No CMD, use `set /p APIFY_TOKEN=Token Apify: ` e depois `INICIAR_WINDOWS.cmd`. O token permanece no processo local, não no navegador. Obtenha-o em https://console.apify.com/settings/integrations. No módulo, informe assuntos e limite de cobrança (US$ 0,05–5,00) e confirme a execução paga. O Actor usa dados públicos e valida canais/grupos; não coleta perfis pessoais ou convites privados. A tarifa informada é de até US$ 0,003 por resultado mais uso da plataforma; consulte os preços atuais. Se a conexão falhar, confira a execução na Apify antes de repetir. Nenhuma execução ocorre sem confirmação do usuário.


## V7 — Console Edition

Layout original inspirado na organização do [Pentestcheatsheet / RedConsole](https://github.com/anshu19981/Pentestcheatsheet), com barra superior, busca global (Ctrl+K), menu lateral responsivo, lista compacta ou cards e tema navy/claro. Online Tools combina o catálogo anterior com ferramentas multitemáticas e consultas externas para descobrir aplicações no navegador. A pesquisa externa não é um crawler nem um índice exclusivo próprio. Os módulos existentes, chaves de armazenamento e integração local opcional Apify permanecem. Links externos podem exigir conta ou pagamento; a disponibilidade de cada ferramenta pode mudar.


## V7.1 — Shell Generator e Hack Recon Tips

Shell Generator cria 10 modelos de diagnóstico Bash/PowerShell (TLS requer Bash e OpenSSL), com validação de parâmetros, prévia, cópia e download. Não executa comandos nem gera shells reversas ou payloads. Hack Recon Tips oferece 30 dicas, pesquisa, referências e exportação JSON. Ambos funcionam offline após carregamento do PWA. Use consultas de rede somente em ambientes próprios ou autorizados. As dependências variam conforme o sistema.
