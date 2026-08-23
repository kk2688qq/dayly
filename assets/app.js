const state={cases:[],taxonomy:[],query:"",category:"",model:""};
const el=(id)=>document.getElementById(id);
const stars=(n)=>"★".repeat(n)+"☆".repeat(5-n);
const linkFor=(item)=>`case.html?slug=${encodeURIComponent(item.slug)}`;
const escapeHtml=(value)=>String(value).replace(/[&<>'"]/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
const searchableText=(value)=>Array.isArray(value)?value.map(searchableText).join(" "):value&&typeof value==="object"?Object.values(value).map(searchableText).join(" "):typeof value==="string"?value:"";

function featuredCard(item){
  const metrics=item.metrics.map(metric=>`<div><strong>${escapeHtml(metric.value)}</strong><span>${escapeHtml(metric.label)}</span></div>`).join("");
  return `<div class="feature-visual"><div class="feature-orbit one"></div><div class="feature-orbit two"></div><span class="feature-number">${escapeHtml(item.id)}</span><div class="feature-logo">${escapeHtml(item.name.slice(0,1))}</div><span class="feature-word">${escapeHtml(item.name)}</span><p>${escapeHtml(item.category)} · ${escapeHtml(item.businessModel)}</p></div><div class="feature-body"><div class="tag-row"><span class="tag">今日案例</span><span class="tag">中国机会 ${stars(item.chinaOpportunity)}</span></div><h3>${escapeHtml(item.name)}</h3><p class="hook">${escapeHtml(item.hook)}</p><p class="summary">${escapeHtml(item.summary)}</p><div class="metrics">${metrics}</div><a class="button button-primary" href="${linkFor(item)}">查看完整拆解 <span aria-hidden="true">›</span></a></div>`;
}
function caseCard(item){return `<article class="case-card"><div class="card-visual tone-${(Number(item.id.slice(1))%3)+1}"><span>${escapeHtml(item.id)}</span><strong>${escapeHtml(item.name.slice(0,1))}</strong><small>${escapeHtml(item.category)}</small></div><div class="card-body"><div class="tag-row"><span class="tag">${escapeHtml(item.businessModel)}</span><span class="rating" aria-label="中国机会 ${item.chinaOpportunity} 星">机会 ${item.chinaOpportunity}.0</span></div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.tagline)}</p><a class="card-link" href="${linkFor(item)}" aria-label="阅读 ${escapeHtml(item.name)} 案例">阅读案例 <span>›</span></a></div></article>`}
function renderCases(){
  const query=state.query.toLocaleLowerCase("zh-CN");
  const filtered=state.cases.filter(item=>{
    const haystack=searchableText(item).toLocaleLowerCase("zh-CN");
    return (!query||haystack.includes(query))&&(!state.category||item.category===state.category)&&(!state.model||item.businessModel===state.model);
  });
  el("case-grid").innerHTML=filtered.map(caseCard).join("");
  el("result-count").textContent=`显示 ${filtered.length} / ${state.cases.length} 个案例`;
  el("empty-state").hidden=filtered.length!==0;
}
function fillSelect(id,values){el(id).insertAdjacentHTML("beforeend",[...new Set(values)].sort((a,b)=>a.localeCompare(b,"zh-CN")).map(value=>`<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join(""))}
async function init(){
  try{
    const response=await fetch("data/cases.json");if(!response.ok)throw new Error("案例数据读取失败");
    const data=await response.json();state.cases=data.cases.filter(item=>item.status==="published").sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));state.taxonomy=data.taxonomy;
    const latest=state.cases[0];el("featured-case").innerHTML=featuredCard(latest);el("latest-issue").textContent=`CASE ${latest.id}`;el("latest-link").href=linkFor(latest);
    el("case-count").textContent=state.cases.length;el("category-count").textContent=new Set(state.cases.map(item=>item.category)).size;
    fillSelect("category-filter",state.cases.map(item=>item.category));fillSelect("model-filter",state.cases.map(item=>item.businessModel));
    el("taxonomy-grid").innerHTML=state.taxonomy.map((item,index)=>`<article class="taxon"><span class="taxon-index">0${index+1}</span><div class="taxon-orb" aria-hidden="true"></div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p><a href="#cases">查看相关机会 <span>›</span></a></article>`).join("");
    renderCases();
  }catch(error){el("featured-case").innerHTML=`<div class="empty-state"><h3>案例数据暂时无法读取</h3><p>${escapeHtml(error.message)}</p></div>`;el("case-grid").innerHTML="";el("result-count").textContent=""}
}
el("search").addEventListener("input",event=>{state.query=event.target.value.trim();renderCases()});
el("category-filter").addEventListener("change",event=>{state.category=event.target.value;renderCases()});
el("model-filter").addEventListener("change",event=>{state.model=event.target.value;renderCases()});
el("clear-filters").addEventListener("click",()=>{state.query="";state.category="";state.model="";el("search").value="";el("category-filter").value="";el("model-filter").value="";renderCases()});
init();
