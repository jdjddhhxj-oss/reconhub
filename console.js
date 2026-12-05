// ReconHub Console: universal catalog search and multi-category online tools.
(()=>{
'use strict';
const webTools=[
['Photopea','Imagem e design','https://www.photopea.com/','Editor de imagens no navegador'],
['Pixlr','Imagem e design','https://pixlr.com/','Editor de fotos'],
['Canva','Imagem e design','https://www.canva.com/','Design e conteúdo visual'],
['SVGOMG','Imagem e design','https://jakearchibald.github.io/svgomg/','Otimização SVG'],
['Squoosh','Imagem e design','https://squoosh.app/','Compressão de imagens'],
['Excalidraw','Imagem e design','https://excalidraw.com/','Quadro de diagramas'],
['diagrams.net','Imagem e design','https://app.diagrams.net/','Fluxogramas e diagramas'],
['CapCut Web','Vídeo e áudio','https://www.capcut.com/editor','Edição de vídeo'],
['Clipchamp','Vídeo e áudio','https://clipchamp.com/','Editor de vídeo'],
['123apps','Vídeo e áudio','https://123apps.com/','Conversão e edição multimídia'],
['AudioMass','Vídeo e áudio','https://audiomass.co/','Editor de áudio'],
['Vocaroo','Vídeo e áudio','https://vocaroo.com/','Gravação de voz'],
['Online Voice Recorder','Vídeo e áudio','https://online-voice-recorder.com/','Gravador de áudio'],
['PDF24 Tools','PDF e documentos','https://tools.pdf24.org/','Utilitários PDF'],
['iLovePDF','PDF e documentos','https://www.ilovepdf.com/','Edição e conversão PDF'],
['Smallpdf','PDF e documentos','https://smallpdf.com/','Utilitários de documentos'],
['CloudConvert','Arquivos e conversão','https://cloudconvert.com/','Conversor de arquivos'],
['Convertio','Arquivos e conversão','https://convertio.co/','Conversor de arquivos'],
['ezyZip','Arquivos e conversão','https://www.ezyzip.com/','Compactação de arquivos'],
['CyberChef','Desenvolvimento','https://gchq.github.io/CyberChef/','Transformações e formatos de dados'],
['JSON Editor Online','Desenvolvimento','https://jsoneditoronline.org/','Visualizador JSON'],
['Regex101','Desenvolvimento','https://regex101.com/','Teste de expressões regulares'],
['CodePen','Desenvolvimento','https://codepen.io/','Playground HTML CSS JS'],
['JSFiddle','Desenvolvimento','https://jsfiddle.net/','Playground JavaScript'],
['StackBlitz','Desenvolvimento','https://stackblitz.com/','Ambiente web de desenvolvimento'],
['Mermaid Live','Desenvolvimento','https://mermaid.live/','Diagramas por texto'],
['DevDocs','Desenvolvimento','https://devdocs.io/','Documentação pesquisável'],
['PageSpeed Insights','SEO e web','https://pagespeed.web.dev/','Desempenho de páginas'],
['W3C Validator','SEO e web','https://validator.w3.org/','Validação HTML'],
['Google Trends','SEO e web','https://trends.google.com/','Tendências de busca'],
['Google Search Console','SEO e web','https://search.google.com/search-console/','Métricas de sites próprios'],
['Internet Archive','Pesquisa e referência','https://archive.org/','Biblioteca digital'],
['Wayback Machine','Pesquisa e referência','https://web.archive.org/','Histórico da web'],
['Openverse','Pesquisa e referência','https://openverse.org/','Mídia com licenças abertas'],
['WolframAlpha','Pesquisa e referência','https://www.wolframalpha.com/','Cálculos e conhecimento'],
['Google Scholar','Pesquisa e referência','https://scholar.google.com/','Pesquisa acadêmica'],
['OSINT Framework','Recon e segurança','https://osintframework.com/','Catálogo de pesquisa pública'],
['OWASP WSTG','Recon e segurança','https://owasp.org/www-project-web-security-testing-guide/','Guia de testes autorizados'],
['Mozilla Observatory','Recon e segurança','https://developer.mozilla.org/en-US/observatory','Avaliação de segurança web'],
['SSL Labs','Recon e segurança','https://www.ssllabs.com/ssltest/','Avaliação TLS de sites autorizados'],
['NVD','Recon e segurança','https://nvd.nist.gov/','Base de vulnerabilidades'],
['OSV','Recon e segurança','https://osv.dev/','Vulnerabilidades de software aberto'],
['TGStat','Telegram','https://tgstat.com/channels/search','Pesquisa de canais públicos'],
['Apify Telegram Search','Telegram','https://apify.com/datahamster/telegram-channels-search','Actor para comunidades públicas; pago'],
['Chunkbase','Games e Minecraft','https://www.chunkbase.com/','Mapas e ferramentas Minecraft'],
['Blockbench','Games e Minecraft','https://web.blockbench.net/','Modelagem 3D no navegador'],
['Minecraft Tools','Games e Minecraft','https://minecraft.tools/','Utilitários Minecraft'],
['ChatGPT','Inteligência artificial','https://chatgpt.com/','Assistente de IA'],
['Hugging Face Spaces','Inteligência artificial','https://huggingface.co/spaces','Demonstrações de aplicações IA'],
['Google Colab','Inteligência artificial','https://colab.research.google.com/','Notebooks e experimentos'],
['Futurepedia','Catálogos de ferramentas','https://www.futurepedia.io/','Diretório de IA'],
['AlternativeTo','Catálogos de ferramentas','https://alternativeto.net/','Alternativas a softwares'],
['ToolFame','Catálogos de ferramentas','https://toolfame.com/','Descoberta de ferramentas online'],
['SearXNG','Pesquisa e referência','https://searx.space/','Diretório de instâncias de metabusca']
];
const safeURL=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const catalog=[...webTools,...CATALOG.online.map(x=>[x[0],x[1],x[2],'Acervo ReconHub'])].filter(x=>safeURL(x[2]));
const entries=[...new Map(catalog.map(x=>[safeURL(x[2]),x])).values()];
const engines={Google:'https://www.google.com/search?q=',Bing:'https://www.bing.com/search?q=',Brave:'https://search.brave.com/search?q=',DuckDuckGo:'https://duckduckgo.com/?q=',Yandex:'https://yandex.com/search/?text='};
const onlineIndex=pages.findIndex(p=>p[1]==='Online Tools');
let initialTerm='';
function toolsPage(){
 const intro=card(root,'ONLINE TOOLS // Pesquisa de ferramentas');intro.classList.add('console-intro');
 intro.append(el('p','Encontre ferramentas que funcionam no navegador. O catálogo local é pesquisável; a busca web abre resultados externos e não garante exclusividade de ferramentas.'));
 const q=field(intro,'Qual ferramenta você procura?','text',initialTerm);initialTerm='';q.placeholder='Ex.: editor de vídeo, Minecraft, conversor PDF, OSINT…';
 const chips=el('div',undefined,'console-chips');intro.append(chips);
 for(const topic of ['Vídeo e áudio','Imagem e design','Recon e segurança','Telegram','Games e Minecraft','Inteligência artificial','Desenvolvimento','PDF e documentos'])btn(chips,topic,()=>{q.value='';category.value=topic;draw()});
 const a=actions(intro);const web=card(root,'Descoberta na web');web.append(el('p','Consulte índices externos com termos que favorecem aplicações online. Não é um crawler próprio.'));const engineRow=actions(web);
 function query(){const t=q.value.trim()|| (category.value==='Todas'?'':category.value);if(!t)throw Error('Informe uma ferramenta ou escolha uma categoria.');return t+' ("online tool" OR "web app" OR "browser based" OR "ferramenta online")'}
 for(const [n,url] of Object.entries(engines))btn(engineRow,n,()=>window.open(url+encodeURIComponent(query()),'_blank','noopener,noreferrer'));
 btn(engineRow,'GitHub Pages',()=>window.open(engines.Google+encodeURIComponent('site:github.io '+query()),'_blank','noopener,noreferrer'));
 btn(engineRow,'Copiar consulta',()=>navigator.clipboard.writeText(query()));
 const f=el('div',undefined,'filters');root.append(f);
 const category=select(f,'Categoria',['Todas',...new Set(entries.map(x=>x[1]))]);const view=select(f,'Exibição',['Lista compacta','Cards']);const out=el('div');root.append(out);let page=0;const size=30;
 function draw(reset=true){if(reset)page=0;const t=norm(q.value.trim()),rows=entries.filter(x=>(category.value==='Todas'||x[1]===category.value)&&norm(x.join(' ')).includes(t));const count=Math.max(1,Math.ceil(rows.length/size));page=Math.min(page,count-1);out.replaceChildren(el('p',rows.length+' ferramentas · página '+(page+1)+' de '+count,'console-status'));const g=view.value==='Cards'?grid(out):el('div');if(view.value!=='Cards')out.append(g);for(const x of rows.slice(page*size,(page+1)*size)){const r=el('article',undefined,view.value==='Cards'?'card':'console-resource'),left=el('div');left.append(el('h3',x[0]),el('span',x[1],'tag'),el('p',x[3]));r.append(left);const acts=actions(r);link(acts,'Abrir ferramenta',safeURL(x[2]));btn(acts,'Copiar link',()=>navigator.clipboard.writeText(x[2]));g.append(r)}const p=actions(out);btn(p,'Anterior',()=>{page--;draw(false)}).disabled=page===0;btn(p,'Próxima',()=>{page++;draw(false)}).disabled=page>=count-1;if(!rows.length)out.append(el('p','Nenhum item no catálogo. Experimente a descoberta na web.'))}
 q.oninput=()=>draw();category.onchange=view.onchange=()=>draw();btn(a,'Limpar filtros',()=>{q.value='';category.value='Todas';draw()});btn(a,'Buscar na web',()=>window.open(engines.Google+encodeURIComponent(query()),'_blank','noopener,noreferrer'),true);draw();
}
if(onlineIndex>=0){pages[onlineIndex][3]=toolsPage;pages[onlineIndex][2]='Catálogo multitemático e pesquisa de aplicações no navegador'}
const input=$('console-search'), results=$('console-results'), menu=$('console-menu'), nav=$('nav');
function closeMenu(){document.body.classList.remove('nav-open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{const on=document.body.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(on))};
nav.addEventListener('click',e=>{if(e.target.closest('button'))closeMenu()});
function closeResults(){results.hidden=true}
function activate(i,t=''){initialTerm=t;go(i);closeResults();closeMenu();window.scrollTo(0,0)}
function search(){const t=norm(input.value.trim());results.replaceChildren();if(!t){results.hidden=true;return}results.hidden=false;
 const matches=pages.map((p,i)=>({p,i})).filter(x=>norm(x.p.slice(0,3).join(' ')).includes(t)).slice(0,8);
 if(matches.length){results.append(el('small','MÓDULOS'));matches.forEach(({p,i})=>btn(results,p[1]+' · '+p[0],()=>activate(i)))}
 const tools=entries.filter(x=>norm(x.join(' ')).includes(t)).slice(0,12);if(tools.length){results.append(el('small','FERRAMENTAS ONLINE'));tools.forEach(x=>link(results,x[0]+' · '+x[1],safeURL(x[2])))}
 if(onlineIndex>=0)btn(results,'Pesquisar ferramentas: '+input.value.trim(),()=>activate(onlineIndex,input.value.trim()),true);
}
input.addEventListener('input',search);input.addEventListener('focus',search);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&input.value.trim()&&onlineIndex>=0){e.preventDefault();activate(onlineIndex,input.value.trim())}if(e.key==='Escape')closeResults()});
document.addEventListener('click',e=>{if(!e.target.closest('.console-search-wrap'))closeResults();if(document.body.classList.contains('nav-open')&&!e.target.closest('aside')&&!e.target.closest('#console-menu'))closeMenu()});
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopImmediatePropagation();input.focus();input.select()}if(e.key==='Escape'){closeResults();closeMenu()}},true);
$('console-tools').onclick=()=>activate(onlineIndex);
$('console-home').onclick=()=>activate(0);
const oldDash=pages[0][3];pages[0][3]=()=>{const c=card(root,'RECONHUB // RESEARCH CONSOLE');c.classList.add('console-intro');c.append(el('p','Um workspace compacto para pesquisa pública, documentação, ferramentas online e organização de auditorias autorizadas.'));const a=actions(c);btn(a,'Online Tools',()=>activate(onlineIndex),true);btn(a,'Dork Library',()=>activate(1));btn(a,'Telegram Search',()=>activate(pages.findIndex(p=>p[1]==='Telegram Recon Search')));btn(a,'Knowledge Base',()=>activate(3));btn(a,'Shell Generator',()=>activate(pages.findIndex(p=>p[1]==='Shell Generator')));btn(a,'Hack Recon Tips',()=>activate(pages.findIndex(p=>p[1]==='Hack Recon Tips')));oldDash()};
go(0);
})();
