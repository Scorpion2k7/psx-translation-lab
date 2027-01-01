// Run from the repository root: node tests/smoke.cjs
const assert=require("node:assert/strict");
const vm=require("node:vm");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const data=JSON.parse(fs.readFileSync(path.join(root,"data/catalog.json"),"utf8"));
const nodes=new Map();
const get=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:"",textContent:"",setAttribute(){},addEventListener(){},focus(){}});return nodes.get(s);};
const context=vm.createContext({console,URL,Intl,location:{hash:"#/"},localStorage:{getItem(){return null;},setItem(){}},document:{documentElement:{},querySelector:get,querySelectorAll:()=>[]},window:{addEventListener(){},scrollTo(){}},fetch:()=>new Promise(()=>{})});
vm.runInContext(fs.readFileSync(path.join(root,"assets/app.js"),"utf8"),context);
context.fixture=data;
const run=s=>vm.runInContext(s,context);
const cardIds=html=>[...html.matchAll(/class="project-card"[^>]+href="#\/project\/([^"]+)"/g)].map(m=>m[1]);
const homeOrder=["devilman","robin-lloyd","tokyo-wakusei-planetokio","racing-lagoon","dr-slump","yakiniku-bugyou","kaze-no-notam","blood-omen","pepsiman","hokuto-no-ken"];
const catalogOrder=["blood-omen","devilman","dr-slump","hokuto-no-ken","kaze-no-notam","pepsiman","racing-lagoon","robin-lloyd","tokyo-wakusei-planetokio","yakiniku-bugyou"];
run("data=fixture;render()");
assert.equal(data.projects.length,22);
assert.deepEqual(data.projects.filter(p=>p.catalogVisible!==false).map(p=>p.id),['hokuto-no-ken','pepsiman','blood-omen','kaze-no-notam','yakiniku-bugyou','dr-slump','racing-lagoon','tokyo-wakusei-planetokio','robin-lloyd','devilman']);
assert.equal(new Set(data.projects.map(p=>p.id)).size,data.projects.length);
assert.match(get("#content").innerHTML,/Sito in <span>preparazione/);
assert.doesNotMatch(get("#content").innerHTML,/<a\s/);
assert.equal(get("#navigation").innerHTML,"");
assert.equal(get("#navigation").hidden,true);
assert.equal(get("#footer-links").hidden,true);
run("lang='en';render()");
assert.match(get("#content").innerHTML,/Website <span>coming soon/);
run("data.site.comingSoon=false;render()");
assert.equal((get("#content").innerHTML.match(/class="project-card"/g)||[]).length,10);
assert.deepEqual(cardIds(get("#content").innerHTML),homeOrder);
assert.equal(get("#navigation").hidden,false);
assert.equal(get("#footer-links").hidden,false);
run("data.site.comingSoon=true;render()");
run("document.documentElement.dataset={preview:'true'};render()");
assert.equal((get("#content").innerHTML.match(/class="project-card"/g)||[]).length,10);
assert.deepEqual(cardIds(get("#content").innerHTML),homeOrder);
assert.equal(get("#navigation").hidden,false);
run("document.documentElement.dataset={};render()");
assert.equal(get("#navigation").hidden,true);
for(const lang of ["it","en"]){
 run("lang="+JSON.stringify(lang));
 for(const page of ["catalog","projects","news"]){
  run("location.hash='#/"+page+"';render()");
  assert.match(get("#content").innerHTML,/<h1>/);
  assert.equal(get("#navigation").hidden,false);
  assert.doesNotMatch(get("#navigation").innerHTML,/#\/guides/);
  assert.doesNotMatch(get("#navigation").innerHTML,/#\/tools/);
  assert.doesNotMatch(get("#content").innerHTML,/filterLang/);
  if(page==="catalog")assert.deepEqual(cardIds(get("#catalog-grid").innerHTML),catalogOrder);
 }
 run("location.hash='#/tools';render()");
 assert.match(get("#content").innerHTML,new RegExp(lang==="it"?"Pagina non trovata":"Page not found"));
 assert.doesNotMatch(get("#navigation").innerHTML,/#\/tools/);
 run("data.site.toolsEnabled=true;render()");
 assert.match(get("#content").innerHTML,/PS1 Trainer Studio/);
 assert.match(get("#navigation").innerHTML,/#\/tools/);
 run("data.site.toolsEnabled=false;render()");
 for(const p of data.projects){
  run("location.hash="+JSON.stringify("#/project/"+p.id)+";render()");
  assert.match(get("#content").innerHTML,/<h1>/);
  const html=get("#content").innerHTML;
  assert.doesNotMatch(html,/#\/guides/);
  if(p.status==="released"){
   assert.ok(html.includes(p.downloads[0].url));
   assert.ok(html.includes(p.cover));
   if(['pepsiman','blood-omen','kaze-no-notam','yakiniku-bugyou','dr-slump','racing-lagoon','tokyo-wakusei-planetokio','robin-lloyd','devilman'].includes(p.id)){assert.equal(p.screenshots.length,0);assert.match(html,new RegExp(lang==='it'?'Screenshot non ancora aggiunti':'Screenshots have not been added yet'));}
   if(p.id==='hokuto-no-ken'){
    assert.equal(p.screenshots.length,6);
    for(const shot of p.screenshots){assert.ok(html.includes('href="'+shot.src+'"'));assert.ok(html.includes('src="'+shot.src+'"'));assert.ok(html.includes(shot.alt[lang]));assert.ok(fs.existsSync(path.join(root,shot.src)));}
   }
   assert.ok(html.indexOf('detail-cover')<html.indexOf('detail-info'));
   assert.ok(html.indexOf('project-downloads')>html.indexOf(lang==="it"?"Screenshot":"Screenshots"));
  }else{
   assert.match(html,new RegExp(lang==="it"?"Nessuna patch pubblicata":"No patch has been released"));
   assert.doesNotMatch(html,/href="https:\/\/mega/);
  }
 }
}
run("location.hash='#/catalog';filters.catalog.q='Devilman';render()");
assert.deepEqual(cardIds(get("#catalog-grid").innerHTML),["devilman"]);
run("filters.catalog.q='';filterResults('catalog')");
assert.equal((get("#catalog-grid").innerHTML.match(/class="project-card"/g)||[]).length,10);
assert.deepEqual(cardIds(get("#catalog-grid").innerHTML),catalogOrder);
assert.match(get("#catalog-grid").innerHTML,/Hokuto no Ken/);
assert.match(get("#catalog-grid").innerHTML,/Pepsiman/);
assert.match(get("#catalog-grid").innerHTML,/Blood Omen/);
run("location.hash='#/projects';render()");
assert.equal((get("#catalog-grid").innerHTML.match(/class="project-card"/g)||[]).length,0);
assert.match(get("#catalog-grid").innerHTML,/No work-in-progress projects published yet/);
run("lang='it';render()");
assert.match(get("#catalog-grid").innerHTML,/Nessun progetto in corso pubblicato al momento/);
run("data.projects.find(p=>p.id==='aconcagua').inProgressVisible=true;render()");
assert.equal((get("#catalog-grid").innerHTML.match(/class="project-card"/g)||[]).length,1);
assert.match(get("#catalog-grid").innerHTML,/Aconcagua/);
run("data.projects.find(p=>p.id==='aconcagua').inProgressVisible=false;lang='en';render()");
run("location.hash='#/catalog';render()");
run("filters.catalog.q='';filters.catalog.status='released';filterResults('catalog')");
assert.equal((get("#catalog-grid").innerHTML.match(/class="project-card"/g)||[]).length,10);
assert.deepEqual(cardIds(get("#catalog-grid").innerHTML),catalogOrder);
assert.match(get("#catalog-grid").innerHTML,/Hokuto no Ken/);
assert.match(get("#catalog-grid").innerHTML,/Pepsiman/);
assert.match(get("#catalog-grid").innerHTML,/Blood Omen/);
assert.equal(run("mega('javascript:alert(1)')"),null);
assert.equal(run("mega('https://mega.nz.evil.test/file/x')"),null);
assert.equal(run("safeImage('assets/images/../bad.webp')"),null);
assert.equal(run("escape('<img>')"),"&lt;img&gt;");
run("location.hash='#/project/unknown';render()");
assert.match(get("#content").innerHTML,/Page not found/);
run("location.hash='#/guides';render()");
assert.match(get("#content").innerHTML,/Page not found/);
assert.equal(data.guides,undefined);
assert.equal(data.projects.filter(p=>p.languages.length>1).length,1);
assert.equal(data.projects.find(p=>p.languages.length>1).id,"geppy-x");
console.log("PASS: site rendering, all project pages in both languages, filters, empty downloads and unsafe-link rejection.");
