(()=>{
'use strict';
const bq=s=>"'"+String(s).replace(/'/g,"'\"'\"'")+"'";
const pq=s=>"'"+String(s).replace(/'/g,"''")+"'";
function file(s){if(!s||s.length>1000||/[\x00-\x1f\x7f]/.test(s))throw Error('Caminho inválido.');return s}
function domain(s){if(s.length>253||!s.includes('.')||!s.split('.').every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p)))throw Error('Domínio inválido.');return s.toLowerCase()}
const models=[
['SHA-256','Arquivo local','./arquivo.txt','Verificar integridade',false,s=>'sha256sum -- '+bq(file(s)),s=>'Get-FileHash -Algorithm SHA256 -LiteralPath '+pq(file(s))],
['DNS A','Domínio autorizado','example.com','Consulta DNS pontual',true,s=>'dig +time=3 +tries=1 '+bq(domain(s))+' A',s=>'Resolve-DnsName -Name '+pq(domain(s))+' -Type A -DnsOnly'],
['HTTP Headers','Domínio autorizado','example.com','Uma requisição HEAD HTTPS sem redirecionamentos',true,s=>'curl --head --silent --show-error --connect-timeout 5 --max-time 15 -- '+bq('https://'+domain(s)+'/'),s=>'$r = Invoke-WebRequest -Method Head -Uri '+pq('https://'+domain(s)+'/')+' -MaximumRedirection 0 -TimeoutSec 15\n$r.Headers'],
['TLS certificado','Domínio autorizado','example.com','Emissor, assunto e validade; requer OpenSSL',true,s=>{const h=domain(s);return 'openssl s_client -connect '+bq(h+':443')+' -servername '+bq(h)+' </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates'},null],
['Formatar JSON','Arquivo JSON local','./dados.json','Formata sem alterar original',false,s=>'python3 -m json.tool -- '+bq(file(s)),s=>'Get-Content -Raw -LiteralPath '+pq(file(s))+' | ConvertFrom-Json | ConvertTo-Json -Depth 100'],
['Inventário local','','','Sistema, arquitetura e disco',false,()=> 'uname -srm\ndf -h .',()=> 'Get-CimInstance Win32_OperatingSystem | Select-Object Caption,Version,OSArchitecture\nGet-PSDrive -PSProvider FileSystem | Select-Object Name,Used,Free'],
['Últimas linhas de log','Arquivo local','./app.log','Últimas 50 linhas',false,s=>'tail -n 50 -- '+bq(file(s)),s=>'Get-Content -Tail 50 -LiteralPath '+pq(file(s))],
['Timestamp UTC','','','Horário de evidências',false,()=> 'date -u +%Y-%m-%dT%H:%M:%SZ',()=> '[DateTime]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ")'],
['Tamanho de arquivo','Arquivo local','./arquivo.txt','Tamanho em bytes',false,s=>'wc -c < '+bq(file(s)),s=>'(Get-Item -LiteralPath '+pq(file(s))+').Length'],
['Versões locais','','','Versões de Git e Python',false,()=> 'git --version\npython3 --version',()=> 'git --version\npython --version']
];
function generate(i,l,s){const m=models[i];if(!m||![0,1].includes(l)||!m[5+l])throw Error('Modelo indisponível neste interpretador.');return (l===0?'#!/usr/bin/env bash\nset -euo pipefail\n':'$ErrorActionPreference = "Stop"\n')+'# ReconHub: '+m[0]+'\n'+m[5+l](s)+'\n'}
function shellPage(){
const c=card(root,'SHELL GENERATOR // Workshop');c.classList.add('console-intro');c.append(el('p','Scripts de diagnóstico e Recon autorizado. Nenhum comando é executado pelo navegador. Revise antes de usar.'));
const lang=select(c,'Interpretador',['Bash (Linux / macOS / WSL)','PowerShell (Windows)']),task=select(c,'Modelo',models.map(m=>m[0])),arg=field(c,'Parâmetro'),desc=el('p');c.append(desc);
const auth=check(c,'Confirmo autorização para consultar o domínio indicado.',false,()=>clear());const pre=result(c,'');pre.setAttribute('aria-live','polite');let code='';
const a=actions(c),copy=btn(a,'Copiar script',()=>navigator.clipboard.writeText(code)),saveBtn=btn(a,'Baixar script',()=>download(lang.selectedIndex===0?'reconhub.sh':'reconhub.ps1',code,true));
function clear(){code='';pre.textContent='Gere o script com os parâmetros atuais.';copy.disabled=saveBtn.disabled=true}
function sync(){const m=models[task.selectedIndex];arg.parentElement.hidden=!m[1];arg.parentElement.firstChild.textContent=m[1]||'Parâmetro';arg.value=m[2];auth.parentElement.hidden=!m[4];auth.checked=false;describe();clear()}
function describe(){const m=models[task.selectedIndex];desc.textContent=m[3]+(m[5+lang.selectedIndex]?'':' · Indisponível neste interpretador.')}
btn(a,'Gerar script',()=>{const m=models[task.selectedIndex];if(m[4]&&!auth.checked)throw Error('Confirme autorização.');code=generate(task.selectedIndex,lang.selectedIndex,arg.value.trim());pre.textContent=code;copy.disabled=saveBtn.disabled=false},true);
task.onchange=sync;lang.onchange=()=>{describe();clear()};arg.oninput=clear;sync();
const refs=card(root,'Documentação');for(const [n,u] of [['Bash','https://www.gnu.org/software/bash/manual/'],['PowerShell','https://learn.microsoft.com/powershell/'],['curl','https://curl.se/docs/'],['OpenSSL','https://docs.openssl.org/']])link(actions(refs),n,u);
}
const w='https://owasp.org/www-project-web-security-testing-guide/',g='https://docs.github.com/',h='https://developer.mozilla.org/docs/Web/HTTP',b='https://www.gnu.org/software/bash/manual/';
const tips=[
['Escopo','Defina limites','Registre ambientes, métodos e datas autorizados.',w],
['Escopo','Leia a política de divulgação','Confirme as regras antes de interagir com sistemas.',w],
['Escopo','Separe laboratório de produção','Pratique em ambientes isolados destinados a treinamento.','https://owasp.org/www-project-juice-shop/'],
['Recon','Passivo versus ativo','Distinga pesquisa pública de requisições diretas ao ativo.',w],
['Recon','Fontes oficiais','Compare documentação, changelogs e repositórios.',g],
['Recon','DNS com contexto','Registre tipo, fonte e data da consulta autorizada.','https://www.rfc-editor.org/rfc/rfc1034'],
['Recon','Metadados TLS','Emissor e validade são contexto, não prova de autorização.','https://www.rfc-editor.org/rfc/rfc5280'],
['Recon','Remova duplicatas','Normalize esquema e host, preservando caminhos relevantes.','https://url.spec.whatwg.org/'],
['Web','Cabeçalhos HTTP','Revise Content-Type e Cache-Control no ambiente autorizado.',h],
['Web','CSP e HSTS','Avalie a política esperada para sua aplicação.',h],
['Web','Validação HTML','Use validadores nas páginas que administra.','https://validator.w3.org/'],
['Web','Status não prova vulnerabilidade','Um 403, 404 ou 500 requer contexto.',h],
['CVE','Versões afetadas','Compare produto, configuração e correções com o registro.','https://nvd.nist.gov/'],
['CVE','Prioridade contextual','Considere exposição, impacto, CVSS, EPSS e KEV.','https://www.cisa.gov/known-exploited-vulnerabilities-catalog'],
['CVE','Dependências','Revise SBOM e avisos de bibliotecas instaladas.','https://osv.dev/'],
['Shell','Aspas e argumentos literais','Evite concatenar entradas desconhecidas em comandos.',b],
['Shell','Revise scripts','Inspecione código e dependências antes de executar.',b],
['Shell','Limites de tempo','Prefira operações pontuais e interrompa diante de erros.','https://curl.se/docs/manpage.html'],
['Shell','Hash de evidências','Preserve o original e calcule SHA-256 das cópias.','https://www.gnu.org/software/coreutils/manual/'],
['OSINT','Pesquise por fonte','Use site: e aspas para localizar documentação pública legítima.','https://support.google.com/websearch/answer/2466433'],
['OSINT','Origem de ferramentas','Confira repositório oficial, licença e releases.',g],
['OSINT','Minimize dados pessoais','Priorize dados de organizações e comunidades públicas.','https://www.gov.br/anpd/pt-br'],
['Evidências','Horário UTC','Registre data, fuso, fonte e método.','https://www.rfc-editor.org/rfc/rfc3339'],
['Evidências','Redação de segredos','Remova tokens, cookies e dados pessoais de relatórios.','https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html'],
['Evidências','Fatos versus hipóteses','Marque observações confirmadas e limitações.',w],
['Relatórios','Correções verificáveis','Inclua impacto confirmado e critérios de reteste.',w],
['Relatórios','Reteste autorizado','Verifique a correção sem ampliar o escopo.',w],
['Estudo','Laboratórios HTTP','Pratique em ambientes de treinamento.','https://portswigger.net/web-security'],
['Estudo','Categorias OWASP','Estude autenticação, autorização e configuração.','https://owasp.org/www-project-top-ten/'],
['Estudo','Diário de aprendizado','Registre resultados esperados, comandos diagnósticos e referências.',w]
];
function tipsPage(){const c=card(root,'HACK RECON // Tricks & Tips');c.classList.add('console-intro');c.append(el('p','Dicas de pesquisa pública, estudo e revisão defensiva.'));const f=el('div',undefined,'filters');root.append(f);const q=field(f,'Pesquisar dica'),cat=select(f,'Categoria',['Todas',...new Set(tips.map(x=>x[0]))]),out=el('div');root.append(out);
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const rows=()=>tips.filter(x=>(cat.value==='Todas'||cat.value===x[0])&&norm(x.join(' ')).includes(norm(q.value.trim())));
btn(actions(c),'Exportar JSON',()=>download('recon-tips.json',rows().map(([category,title,tip,url])=>({category,title,tip,url}))));
function draw(){const list=rows();out.replaceChildren(el('p',list.length+' de '+tips.length+' dicas','console-status'));for(const [category,title,tip,url] of list){const r=el('article',undefined,'console-resource'),left=el('div');left.append(el('h3',title),el('span',category,'tag'),el('p',tip));r.append(left);const a=actions(r);link(a,'Referência',url);btn(a,'Copiar',()=>navigator.clipboard.writeText(title+'\n'+tip));out.append(r)}}
q.oninput=cat.onchange=draw;draw()}
function register(){for(const [name,subtitle,fn] of [['Shell Generator','Scripts Bash e PowerShell de diagnóstico e Recon autorizado',shellPage],['Hack Recon Tips','Tricks, dicas e referências de pesquisa responsável',tipsPage]]){const i=pages.length;pages.push(['Pesquisa',name,subtitle,fn]);btn($('nav'),name,()=>go(i))}}
register();
})();
