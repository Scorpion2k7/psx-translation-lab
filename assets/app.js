"use strict";

const $ = s => document.querySelector(s);
const escape = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dictionary = {
 it:{home:"Home",catalog:"Traduzioni",projects:"In corso",news:"News",tools:"Tool",guides:"Guide",nav:"Navigazione principale",skip:"Vai al contenuto",heroTag:"Fan translations · PlayStation",heroTitle:"Una nuova vita per i giochi",heroAccent:"PlayStation.",heroText:"Traduzioni, sottotitoli e strumenti per riscoprire i giochi della prima PlayStation, un progetto alla volta.",browse:"Esplora le traduzioni",updates:"Ultime news",featured:"Progetti in evidenza",featuredSub:"Una selezione dei progetti attualmente in sviluppo.",all:"Vedi tutto",catalogSub:"Cerca un gioco o filtra per lingua e disponibilità della patch.",projectsSub:"Traduzioni e miglioramenti ancora in sviluppo.",newsSub:"Aggiornamenti sul lavoro e sulle pubblicazioni.",toolsSub:"Utility e strumenti dedicati al modding PlayStation.",guidesSub:"Indicazioni generali per usare le patch in modo corretto.",development:"In sviluppo",released:"Patch disponibile",search:"Cerca gioco",placeholder:"Titolo, lingua, seriale…",status:"Stato",allStatus:"Tutti gli stati",language:"Lingua",allLang:"Tutte le lingue",results:"risultati",noResults:"Nessun gioco corrisponde alla ricerca.",detail:"Scheda progetto",back:"← Torna al catalogo",serial:"Seriale di riferimento",platform:"Piattaforma",patches:"Download patch",noPatch:"Nessuna patch pubblicata al momento.",screenshots:"Screenshot",noScreens:"Screenshot non ancora aggiunti.",changelog:"Aggiornamenti del progetto",noChanges:"Nessun changelog pubblico disponibile.",guideLink:"Leggi le guide per applicare le patch",download:"Scarica su MEGA",version:"Versione",notFound:"Pagina non trovata",notFoundText:"La scheda richiesta non è disponibile.",loadError:"Impossibile caricare il catalogo. Riprova aggiornando la pagina.",noNews:"Non ci sono ancora notizie.",noTools:"Nessuno strumento disponibile.",footer:"Progetto amatoriale indipendente, non affiliato a Sony. Distribuiamo solo patch, non immagini complete dei giochi.",error:"Caricamento non riuscito",italian:"Italiano",english:"Inglese",french:"Francese",german:"Tedesco",spanish:"Spagnolo"},
 en:{home:"Home",catalog:"Translations",projects:"In progress",news:"News",tools:"Tools",guides:"Guides",nav:"Main navigation",skip:"Skip to content",heroTag:"Fan translations · PlayStation",heroTitle:"A new life for",heroAccent:"PlayStation games.",heroText:"Translations, subtitles and tools for rediscovering the original PlayStation, one project at a time.",browse:"Explore translations",updates:"Latest news",featured:"Featured projects",featuredSub:"A selection of projects currently in development.",all:"View all",catalogSub:"Find a game or filter by language and patch availability.",projectsSub:"Translations and improvements still in development.",newsSub:"Project progress and release updates.",toolsSub:"Utilities and tools for PlayStation modding.",guidesSub:"General instructions for applying patches correctly.",development:"In development",released:"Patch available",search:"Search games",placeholder:"Title, language, serial…",status:"Status",allStatus:"All statuses",language:"Language",allLang:"All languages",results:"results",noResults:"No games match your search.",detail:"Project details",back:"← Back to catalog",serial:"Reference serial",platform:"Platform",patches:"Patch downloads",noPatch:"No patch has been released yet.",screenshots:"Screenshots",noScreens:"Screenshots have not been added yet.",changelog:"Project updates",noChanges:"No public changelog available yet.",guideLink:"Read the patch installation guides",download:"Download on MEGA",version:"Version",notFound:"Page not found",notFoundText:"The requested project is not available.",loadError:"Unable to load the catalog. Please reload the page.",noNews:"There is no news yet.",noTools:"No tools available yet.",footer:"Independent fan project, not affiliated with Sony. We distribute patches only, not complete game images.",error:"Unable to load",italian:"Italian",english:"English",french:"French",german:"German",spanish:"Spanish"}
};
let lang = "it";
try { if (localStorage.getItem("psx-lang") === "en") lang = "en"; } catch {}
const t = k => dictionary[lang][k] || k;
const tr = value => typeof value === "string" ? value : value?.[lang] || value?.it || "";
let data;
const filters = {catalog:{q:"",status:"all",language:"all"},projects:{q:"",status:"development",language:"all"}};
const routes = [["home","#/"],["catalog","#/catalog"],["projects","#/projects"],["news","#/news"],["tools","#/tools"],["guides","#/guides"]];
function route(){const hash=location.hash; return hash.startsWith("#/")?hash.slice(2).split("/").filter(Boolean):[];}
function localizedDate(date){const d = new Date(date+"T12:00:00Z"); return Number.isNaN(d.getTime()) ? date : new Intl.DateTimeFormat(lang==="it"?"it-IT":"en-GB",{dateStyle:"long",timeZone:"UTC"}).format(d);}
function safeImage(path){return typeof path==="string" && /^assets\/images\/[\w./-]+\.(webp|png|jpe?g|avif|gif)$/i.test(path) && !path.includes("..") ? path : null;}
function mega(url){try{const u=new URL(url);return u.protocol==="https:"&&["mega.nz","mega.co.nz"].includes(u.hostname)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function validDownloads(item){return (item.downloads||[]).filter(d=>mega(d.url));}
function status(item){return item.status==="released" && validDownloads(item).length ? "released":"development";}
function titleText(s){return escape(s);}
function art(p){
 const tone=/^#[0-9a-f]{6}$/i.test(p.color||"")?p.color:"#a9e676";
 const cover=safeImage(p.cover);
 const words=p.title.split(/[\s:&-]+/).filter(Boolean);
 const abbr=words.length===1?words[0].slice(0,3).toUpperCase():words.slice(0,4).map(w=>w[0]).join("").toUpperCase();
 return '<div class="card-art" style="--tone:'+tone+'">'+(cover?'<img class="cover" src="'+escape(cover)+'" alt="'+escape(p.title)+'" loading="lazy">':'<span aria-hidden="true" class="abbr">'+escape(abbr)+'</span><span class="code" aria-hidden="true">PLAYSTATION · PS1</span>')+'</div>';
}
function pill(p){const s=status(p);return '<span class="pill '+(s==="released"?"release":"")+'">'+t(s)+'</span>';}
function card(p){const tone=/^#[0-9a-f]{6}$/i.test(p.color||"")?p.color:"#a9e676";
 return '<a class="project-card" style="--tone:'+tone+'" href="#/project/'+encodeURIComponent(p.id)+'">'+art(p)+'<div class="card-body"><div class="card-meta">'+pill(p)+'<span class="langs">'+escape(p.languages.join(" · "))+'</span></div><h3>'+escape(p.title)+'</h3><p>'+escape(tr(p.summary))+'</p><span class="card-link">'+t("detail")+' →</span></div></a>';
}
function listCards(projects){return projects.length?'<div class="grid">'+projects.map(card).join("")+'</div>':'<div class="empty"><p>'+t("noResults")+'</p></div>';}
function newsItem(n){return '<article class="news-item"><time datetime="'+escape(n.date)+'">'+escape(localizedDate(n.date))+'</time><h3>'+escape(tr(n.title))+'</h3><p>'+escape(tr(n.body))+'</p></article>';}
function newsList(){return [...data.news].sort((a,b)=>b.date.localeCompare(a.date));}
function head(title,subtitle){return '<div class="page-head"><h1>'+escape(title)+'</h1><p>'+escape(subtitle)+'</p></div>';}
function home(){
 return '<section class="hero"><div class="hero-copy"><div class="kicker">'+t("heroTag")+'</div><h1>'+t("heroTitle")+' <span>'+t("heroAccent")+'</span></h1><p>'+t("heroText")+'</p><div class="buttons"><a class="button primary" href="#/catalog">'+t("browse")+' →</a><a class="button" href="#/news">'+t("updates")+'</a></div></div><div class="hero-art" aria-hidden="true"><div class="disc"><span class="disc-label">PSX LAB</span><span class="disc-label bottom">FAN TRANSLATIONS</span></div></div></section>'+
 '<section class="section"><div class="section-head"><div><h2>'+t("featured")+'</h2><p>'+t("featuredSub")+'</p></div><a href="#/catalog">'+t("all")+' →</a></div>'+listCards(data.projects.slice(0,6))+'</section>'+
 '<section class="section"><div class="section-head"><h2>'+t("updates")+'</h2><a href="#/news">'+t("all")+' →</a></div><div class="stack">'+(newsList().slice(0,2).map(newsItem).join("")||'<p>'+t("noNews")+'</p>')+'</div></section>';
}
const langNames={IT:"italian",EN:"english",FR:"french",DE:"german",ES:"spanish"};
function option(value,label,selected){return '<option value="'+escape(value)+'"'+(selected===value?" selected":"")+'>'+escape(label)+'</option>';}
function catalog(mode){
 const f=filters[mode];const options=[...new Set(data.projects.flatMap(p=>p.languages))].sort();
 return head(t(mode),t(mode==="catalog"?"catalogSub":"projectsSub"))+'<div class="controls"><label>'+t("search")+'<input id="query" type="search" placeholder="'+escape(t("placeholder"))+'" value="'+escape(f.q)+'"></label>'+
 (mode==="catalog"?'<label>'+t("status")+'<select id="status">'+[["all","allStatus"],["development","development"],["released","released"]].map(([v,k])=>option(v,t(k),f.status)).join("")+'</select></label>':"")+
 '<label>'+t("language")+'<select id="filterLang">'+option("all",t("allLang"),f.language)+options.map(v=>option(v,t(langNames[v]||v),f.language)).join("")+'</select></label></div><p class="results" id="results" role="status"></p><div id="catalog-grid"></div>';
}
function filterResults(mode){
 const f=filters[mode],q=f.q.trim().toLocaleLowerCase();
 const found=data.projects.filter(p=>(f.status==="all"||status(p)===f.status)&&(f.language==="all"||p.languages.includes(f.language))&&[p.title,p.serial,p.languages.join(" "),...p.languages.map(v=>t(langNames[v]||v)),tr(p.summary)].join(" ").toLocaleLowerCase().includes(q));
 $("#results").textContent=found.length+" "+t("results");$("#catalog-grid").innerHTML=listCards(found);
}
function downloadList(item){
 const downloads=validDownloads(item);
 return downloads.length?'<div class="stack">'+downloads.map(d=>'<div class="panel download"><div><strong>'+escape(tr(d.title)||t("version"))+' '+escape(d.version||"")+'</strong><p>'+escape(d.format||"")+' '+escape(tr(d.notes))+'</p></div><a class="button primary" href="'+escape(mega(d.url))+'" target="_blank" rel="noopener noreferrer">'+t("download")+' ↗</a></div>').join("")+'</div>':'<div class="panel"><p>'+t("noPatch")+'</p></div>';
}
function project(id){
 const p=data.projects.find(x=>x.id===id);if(!p)return notFound();
 const images=(p.screenshots||[]).filter(x=>safeImage(x.src));
 return '<a class="back" href="#/catalog">'+t("back")+'</a><div class="detail-top"><div>'+pill(p)+'<h1>'+escape(p.title)+'</h1><p>'+escape(tr(p.summary))+'</p><div class="facts"><div class="fact"><small>'+t("platform")+'</small><strong>PlayStation (PS1)</strong></div><div class="fact"><small>'+t("language")+'</small><strong>'+escape(p.languages.join(" · "))+'</strong></div>'+(p.serial?'<div class="fact"><small>'+t("serial")+'</small><strong>'+escape(p.serial)+'</strong></div>':"")+'</div></div>'+art(p)+'</div>'+
 '<section class="section"><div class="section-head"><h2>'+t("patches")+'</h2></div>'+downloadList(p)+'<p style="margin-top:12px"><a class="back" href="#/guides">'+t("guideLink")+' →</a></p></section>'+
 '<section class="section"><div class="section-head"><h2>'+t("screenshots")+'</h2></div>'+(images.length?'<div class="gallery">'+images.map(x=>'<a href="'+escape(safeImage(x.src))+'" target="_blank" rel="noopener noreferrer"><img src="'+escape(safeImage(x.src))+'" alt="'+escape(tr(x.alt)||p.title)+'" loading="lazy"></a>').join("")+'</div>':'<div class="panel"><p>'+t("noScreens")+'</p></div>')+'</section>'+
 '<section class="section"><div class="section-head"><h2>'+t("changelog")+'</h2></div>'+(p.changelog.length?'<div class="stack">'+p.changelog.map(newsItem).join("")+'</div>':'<div class="panel"><p>'+t("noChanges")+'</p></div>')+'</section>';
}
function notFound(){return head(t("notFound"),t("notFoundText"))+'<a class="button" href="#/">'+t("home")+'</a>';}
function toolPage(){return head(t("tools"),t("toolsSub"))+'<div class="tool-list">'+(data.tools.map(item=>'<article class="panel tool-item"><h2>'+escape(item.title)+'</h2><p>'+escape(tr(item.summary))+'</p>'+downloadList(item)+'</article>').join("")||'<p>'+t("noTools")+'</p>')+'</div>';}
function guides(){return head(t("guides"),t("guidesSub"))+'<div class="stack">'+data.guides.map(g=>'<article class="guide"><h2>'+escape(tr(g.title))+'</h2><ol>'+tr(g.steps).map(s=>'<li>'+escape(s)+'</li>').join("")+'</ol></article>').join("")+'</div>';}
function isLanding(page){return page==="home" && document.documentElement.dataset?.preview!=="true" && data?.site?.comingSoon!==false;}
function comingSoon(){
 return '<section class="hero coming-soon"><div class="hero-copy"><div class="kicker">PSX Translation Lab</div><h1>'+(lang==="it"?'Sito in <span>preparazione.</span>':'Website <span>coming soon.</span>')+'</h1><p>'+(lang==="it"?'Stiamo lavorando a un nuovo spazio dedicato alle traduzioni amatoriali e agli strumenti per la prima PlayStation. A presto!':'We’re preparing a new home for fan translations and tools for the original PlayStation. See you soon!')+'</p></div><div class="hero-art" aria-hidden="true"><div class="disc"><span class="disc-label">PSX LAB</span><span class="disc-label bottom">FAN TRANSLATIONS</span></div></div></section>';
}
function updateChrome(page){
 document.documentElement.lang=lang;
 $("#navigation").setAttribute("aria-label",t("nav"));
 const landing=isLanding(page)||!data;
 $("#navigation").hidden=landing;$("#footer-links").hidden=landing;
 $("#navigation").innerHTML=landing?"":routes.map(([k,href])=>'<a href="'+href+'"'+(page===k||page==="project"&&k==="catalog"?' aria-current="page"':"")+'>'+t(k)+'</a>').join("");
 $("#skip").textContent=t("skip");$("#footer-note").textContent=t("footer");$("#footer-guide").textContent=t("guides");
 document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
}
function render(){
 const [page="home",id]=route();updateChrome(page);
 if(!data){if(page==="home")$("#content").innerHTML=comingSoon();return;}
 const views={home,news:()=>head(t("news"),t("newsSub"))+'<div class="stack">'+(newsList().map(newsItem).join("")||'<p>'+t("noNews")+'</p>')+'</div>',catalog:()=>catalog("catalog"),projects:()=>catalog("projects"),tools:toolPage,guides,project:()=>project(id)};
 $("#content").innerHTML=isLanding(page)?comingSoon():Object.hasOwn(views,page)?views[page]():notFound();
 const p=page==="project"?data.projects.find(x=>x.id===id):null;
 document.title=(page==="home"?"":(p?.title||t(page))+" | ")+"PSX Translation Lab";
 if(page==="catalog"||page==="projects"){
 const f=filters[page];$("#query").addEventListener("input",e=>{f.q=e.target.value;filterResults(page);});
 $("#filterLang").addEventListener("change",e=>{f.language=e.target.value;filterResults(page);});
 $("#status")?.addEventListener("change",e=>{f.status=e.target.value;filterResults(page);});
 filterResults(page);
 }
}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;try{localStorage.setItem("psx-lang",lang);}catch{}render();}));
$("#skip").addEventListener("click",e=>{e.preventDefault();$("#content").focus();});
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0);$("#content").focus({preventScroll:true});});
updateChrome(route()[0]||"home");
fetch("data/catalog.json?v=20261229-02",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(json=>{data=json;render();}).catch(error=>{console.error(error);if(route()[0] && route()[0]!=="home")$("#content").innerHTML=head(t("error"),t("loadError"));else $("#content").innerHTML=comingSoon();});
