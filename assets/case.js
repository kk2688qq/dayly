const el=(id)=>document.getElementById(id);
const escapeHtml=(value)=>String(value).replace(/[&<>'"]/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
const stars=(n)=>"★".repeat(n)+"☆".repeat(5-n);
function setMeta(selector,attribute,name,content){let node=document.head.querySelector(selector);if(!node){node=document.createElement("meta");node.setAttribute(attribute,name);document.head.appendChild(node)}node.content=content}
const renderParagraphs=(paragraphs=[])=>paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join("");
const renderBullets=(items=[],className="detail-list")=>items.length?`<ul class="${className}">${items.map(item=>`<li>${escapeHtml(item)}</li>`).join("")}</ul>`:"";
function renderFacts(facts=[]){return facts.length?`<dl class="fact-grid">${facts.map(fact=>`<div><dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd>${fact.note?`<small>${escapeHtml(fact.note)}</small>`:""}</div>`).join("")}</dl>`:""}
function renderTimeline(items=[]){return items.length?`<ol class="timeline">${items.map(item=>`<li><span>${escapeHtml(item.stage)}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.detail)}</p></div></li>`).join("")}</ol>`:""}
function renderCards(items=[]){return items.length?`<div class="decision-grid">${items.map((item,index)=>`<article><span>${String(index+1).padStart(2,"0")}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`).join("")}</div>`:""}
function renderTable(table){if(!table?.columns?.length||!table?.rows?.length)return "";return `<div class="table-wrap"><table><thead><tr>${table.columns.map(column=>`<th scope="col">${escapeHtml(column)}</th>`).join("")}</tr></thead><tbody>${table.rows.map(row=>`<tr>${row.map((cell,index)=>index===0?`<th scope="row">${escapeHtml(cell)}</th>`:`<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
function renderFlow(steps=[]){return steps.length?`<ol class="growth-flow" aria-label="增长路径">${steps.map(step=>`<li>${escapeHtml(step)}</li>`).join("")}</ol>`:""}
function renderScorecard(items=[]){return items.length?`<div class="scorecard">${items.map(item=>`<div><span>${escapeHtml(item.label)}</span><strong aria-label="${item.score} 星">${stars(item.score)}</strong>${item.note?`<small>${escapeHtml(item.note)}</small>`:""}</div>`).join("")}</div>`:""}
function renderMethods(items=[]){return items.length?`<div class="method-grid">${items.map(item=>`<article><span>${escapeHtml(item.code)}</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.principle)}</p></article>`).join("")}</div>`:""}
function renderSubsections(items=[]){return items.map(item=>`<div class="subsection"><h3>${escapeHtml(item.title)}</h3>${renderParagraphs(item.paragraphs)}${renderBullets(item.bullets)}${item.quote?`<blockquote>${escapeHtml(item.quote)}</blockquote>`:""}</div>`).join("")}
function renderSection(section,index){
  const quote=section.quote?`<blockquote>${escapeHtml(section.quote)}</blockquote>`:"";
  const insights=section.insights?`<ul class="insight-list">${section.insights.map((item,i)=>`<li><strong>${String(i+1).padStart(2,"0")}</strong>　${escapeHtml(item)}</li>`).join("")}</ul>`:"";
  const note=section.note?`<p class="evidence-note">${escapeHtml(section.note)}</p>`:"";
  return `<section id="section-${index}"${section.china?' class="china-box"':''}><h2>${escapeHtml(section.title)}</h2>${renderParagraphs(section.paragraphs)}${renderFacts(section.facts)}${renderTimeline(section.timeline)}${renderCards(section.cards)}${renderFlow(section.flow)}${renderTable(section.table)}${renderSubsections(section.subsections)}${renderBullets(section.checklist,"check-list")}${quote}${insights}${renderScorecard(section.scorecard)}${renderMethods(section.methods)}${note}</section>`
}
function renderCase(item){
  document.title=`${item.name}｜AI 创业灵感库`;
  document.querySelector('meta[name="description"]').content=item.summary;
  setMeta('meta[property="og:title"]',"property","og:title",`${item.name}｜AI 创业灵感库`);
  setMeta('meta[property="og:description"]',"property","og:description",item.summary);
  setMeta('meta[property="og:type"]',"property","og:type","article");
  setMeta('meta[name="twitter:title"]',"name","twitter:title",`${item.name}｜AI 创业灵感库`);
  setMeta('meta[name="twitter:description"]',"name","twitter:description",item.summary);
  const navigation=item.sections.map((section,index)=>`<a href="#section-${index}">${escapeHtml(section.title.replace(/^[一二三四五六七八九十]+、/,""))}</a>`).join("");
  const sources=item.sources.map(source=>`<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)} ↗</a>${source.note?`<small>${escapeHtml(source.note)}</small>`:""}</li>`).join("");
  const tags=(item.keywords||[]).map(tag=>`<span>#${escapeHtml(tag)}</span>`).join("");
  return `<header class="case-hero"><a class="back-link" href="./#cases">‹ 返回案例库</a><div class="case-kicker"><span>${escapeHtml(item.id)} · ${escapeHtml(item.publishedAt)}</span><span class="opportunity-badge">中国机会 ${item.chinaOpportunity}.0 / 5</span></div><p class="case-category">${escapeHtml(item.category)} · ${escapeHtml(item.businessModel)}</p><h1>${escapeHtml(item.name)}</h1><p class="case-hook">${escapeHtml(item.hook)}</p><div class="case-tags">${tags}</div><div class="case-meta"><div><span>行业</span><strong>${escapeHtml(item.category)}</strong></div><div><span>创业模型</span><strong>${escapeHtml(item.businessModel)}</strong></div><div><span>主要客户</span><strong>${escapeHtml(item.customer)}</strong></div><div><span>收费方式</span><strong>${escapeHtml(item.pricing)}</strong></div></div></header><div class="article-layout"><aside class="article-aside"><div class="aside-box"><strong>本文目录</strong>${navigation}</div></aside><div class="article-body"><section class="lead-conclusion"><span>THE BIG IDEA</span><h2>一句话结论</h2><p>${escapeHtml(item.summary)}</p></section>${item.sections.map(renderSection).join("")}<section class="sources"><h2>事实来源</h2><p>以下链接用于核验项目与产品信息；未披露的数据明确标注为未披露，市场判断与中国复制建议属于编辑分析。</p><ol class="source-list">${sources}</ol></section></div></div>`;
}
async function init(){try{const response=await fetch("data/cases.json");if(!response.ok)throw new Error();const data=await response.json();const slug=new URLSearchParams(location.search).get("slug")||data.cases.find(item=>item.status==="published")?.slug;const item=data.cases.find(entry=>entry.slug===slug&&entry.status==="published");if(!item)throw new Error();el("case-article").innerHTML=renderCase(item);el("case-article").hidden=false}catch{el("case-error").hidden=false}finally{el("case-loading").hidden=true}}
init();
