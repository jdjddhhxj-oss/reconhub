/* ReconHub virtual public-documentation index.
   IDs are stable: do not reorder the dimensions or change the date range.
   100 topics × 25 sources × 10 facets × 5 modes × 120 months = 15,000,000. */
const DORK_INDEX=(()=>{
'use strict';
const themes=Object.entries(CATALOG.themes).flatMap(([category,topics])=>topics.split('|').map(title=>({category,title})));
const more={
'Privacidade e governança':'privacy engineering|data protection principles|data retention policy|data classification|security awareness training|security audit methodology|business continuity planning',
'Correção e qualidade':'patch management|vulnerability remediation|security regression testing|security acceptance criteria|software update policy|release management|configuration baseline',
'Criptografia e identidade':'cryptographic key management guidance|digital signatures|certificate lifecycle management|public key infrastructure|identity federation|multi factor authentication|password policy guidance',
'Documentação e observabilidade':'API documentation|audit trail requirements|security metrics|log retention|incident documentation|security architecture review|software inventory standards'
};
for(const [category,topics] of Object.entries(more))for(const title of topics.split('|'))themes.push({category,title});
const sources=['owasp.org','nist.gov','cisa.gov','developer.mozilla.org','docs.github.com','cloud.google.com','learn.microsoft.com','docs.aws.amazon.com','rfc-editor.org','first.org','www.enisa.europa.eu','ncsc.gov.uk','www.cyber.gov.au','cert.europa.eu','www.cisecurity.org','www.cnil.fr','edpb.europa.eu','www.w3.org','ietf.org','www.iana.org','cyclonedx.org','spdx.dev','openssf.org','slsa.dev','www.kernel.org'];
const facets=['documentation','guidance','best practices','standard','recommendations','reference','implementation guide','checklist','overview','technical report'];
const modes=[{label:'Geral',suffix:''},{label:'PDF',suffix:' filetype:pdf'},{label:'HTML',suffix:' filetype:html'},{label:'DOCX',suffix:' filetype:docx'},{label:'Título',suffix:null}];
const pad=n=>String(n).padStart(2,'0'),date=(y,m)=>y+'-'+pad(m)+'-01';
const months=Array.from({length:120},(_,i)=>{const y=2017+Math.floor(i/12),m=i%12+1;return {label:y+'-'+pad(m),year:String(y),after:date(y,m),before:m===12?date(y+1,1):date(y,m+1)}});
const dims=[themes.length,sources.length,facets.length,modes.length,months.length];
const total=dims.reduce((a,b)=>a*b,1);
if(total!==15000000||themes.length!==new Set(themes.map(x=>x.title)).size)throw Error('Dimensões inválidas do índice virtual');
function decode(id){if(typeof id!=='string'||!/^V\d{8}$/.test(id))return null;let n=Number(id.slice(1))-1;if(n<0||n>=total)return null;const idx=[];for(let i=dims.length-1;i>=0;i--){idx[i]=n%dims[i];n=Math.floor(n/dims[i])}return idx}
function encode(idx){return 'V'+String(idx.reduce((n,x,i)=>n*dims[i]+x,0)+1).padStart(8,'0')}
function make(idx){const [t,s,f,m,w]=idx,topic=themes[t],source=sources[s],facet=facets[f],mode=modes[m],month=months[w];const suffix=mode.suffix===null?' intitle:"'+topic.title+'"':mode.suffix;return {id:encode(idx),title:topic.title+' · '+facet,category:topic.category,level:'Avançado',engine:'Google',source,month:month.label,format:mode.label,generated:true,query:'site:'+source+' "'+topic.title+'" "'+facet+'"'+suffix+' after:'+month.after+' before:'+month.before}}
function byId(id){const idx=decode(id);return idx?make(idx):null}
function filter(opts={}){const all=(xs,fn)=>xs.map((x,i)=>fn(x)?i:-1).filter(i=>i>=0);const terms=String(opts.topic||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
 const axes=[all(themes,x=>(!opts.category||x.category===opts.category)&&terms.every(t=>(x.title+' '+x.category).toLowerCase().includes(t))),all(sources,x=>!opts.source||x===opts.source),all(facets,x=>!opts.facet||x===opts.facet),all(modes,x=>!opts.mode||x.label===opts.mode),all(months,x=>(!opts.year||x.year===opts.year)&&(!opts.month||x.label.endsWith('-'+opts.month)))];
 const count=axes.reduce((n,a)=>n*a.length,1);
 function at(n){if(!Number.isSafeInteger(n)||n<0||n>=count)return null;const idx=[];for(let i=axes.length-1;i>=0;i--){idx[i]=axes[i][n%axes[i].length];n=Math.floor(n/axes[i].length)}return make(idx)}
 function page(start=0,limit=24){if(!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(limit)||limit<1)return [];return Array.from({length:Math.min(limit,200,Math.max(0,count-start))},(_,i)=>at(start+i))}
 return {count,at,page};
}
return Object.freeze({total,byId,filter,categories:[...new Set(themes.map(x=>x.category))],sources:[...sources],facets:[...facets],modes:modes.map(x=>x.label),years:[...new Set(months.map(x=>x.year))]});
})();
