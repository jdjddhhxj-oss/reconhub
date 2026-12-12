# Hunter Recon! — Wild Cards / Volume 01

Microlearning de segurança web em português: 50 cartões originais com oneliners, explicação, mini laboratório, resultado esperado e referência. Interface responsiva com arte futurista Hunter Recon, cores por categoria, busca, filtros, favoritos, domínio dos cartões e missão de até 15 minutos.

## Abrir
- Clone ou baixe o repositório, mantenha `index.html`, `cards.js` e `art.css` juntos e abra `hunter-recon/index.html` no navegador.
- Para servir localmente, entre na pasta `hunter-recon` e execute `python3 -m http.server 8000 --bind 127.0.0.1`. Abra http://127.0.0.1:8000.
- Para publicar online, o administrador pode configurar GitHub Pages a partir da branch main e raiz, caso isso seja compatível com a hospedagem existente. O caminho do projeto será /hunter-recon/. A configuração de Pages não faz parte deste commit.

## Estudar
1. Selecione uma categoria: Linux, Bash, Laboratório, HTTP, Dados, Recon, Web Security, API, Evidências ou Automação.
2. Leia a anatomia do comando, copie para uma sessão de laboratório própria e complete o exercício.
3. Abra o resultado esperado, compare e marque como dominado.
4. Use Missão de 15 min para selecionar cartões ainda não dominados.
5. Exporte a seleção em JSON, CSV, Markdown, HTML estático, TSV para Anki (importar como frente/verso) ou imprima em PDF pelo navegador.

## Segurança e limitações
Somente sistemas próprios, dados fictícios, CTFs ou autorização expressa. O exemplo de servidor local usa uma pasta vazia de laboratório. Os comandos pressupõem Linux ou WSL e ferramentas pertinentes. Não há execução remota, login, pagamento, servidor de dados ou sincronização. Favoritos e progresso usam localStorage e podem ser apagados pelo navegador. A arte de fundo é uma versão WebP reduzida da imagem gerada para o projeto. Os comandos não foram executados em testes de integração. Revise as referências e adapte versões e pré-requisitos antes de publicar conteúdo comercial.

## Roadmap editorial (meta futura de 1.000)
50 por categoria em 20 coleções: Linux, Bash, Python, Laboratórios, HTTP, Dados, OSINT, Recon autorizado, DNS, Recon histórico, Crawling autorizado, JavaScript, Burp Suite, OWASP, APIs, Defesa, CVE, Evidências, Relatórios, Automação/IA. Os 50 cartões atuais são o volume piloto, não 1.000 cartões prontos.

## Estrutura de cada cartão
ID estável, categoria, tipo, título, comando, explicação, exercício, resposta, nível, duração, referência, escopo e status de revisão.

## Produto comercial
Este diretório está em repositório público: o conteúdo e código são visíveis a todos. Para vender uma edição premium, mantenha os materiais exclusivos em ambiente com controle de acesso; esconder links ou botões não é proteção. Evite prometer certificação reconhecida ou ganhos garantidos.

Slogan: Uma técnica, um comando, uma missão.
