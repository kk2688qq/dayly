const el=(id)=>document.getElementById(id);
const escapeHtml=(value)=>String(value).replace(/[&<>'"]/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
const stars=(n)=>"★".repeat(n)+"☆".repeat(5-n);
function setMeta(selector,attribute,name,content){let node=document.head.querySelector(selector);if(!node){node=document.createElement("meta");node.setAttribute(attribute,name);document.head.appendChild(node)}node.content=content}
function renderSection(section,index){const paragraphs=(section.paragraphs||[]).map(p=>`<p>${escapeHtml(p)}</p>`).join("");const quote=section.quote?`<blockquote>${escapeHtml(section.quote)}</blockquote>`:"";const insights=section.insights?`<ul class="insight-list">${section.insights.map((item,i)=>`<li><strong>0${i+1}</strong>　${escapeHtml(item)}</li>`).join("")}</ul>`:"";return `<section id="section-${index}"${section.china?' class="china-box"':''}><h2>${escapeHtml(section.title)}</h2>${paragraphs}${quote}${insights}</section>`}
function renderCase(item){
  document.title=`${item.name}｜AI 创业灵感库`;
  document.querySelector('meta[name="description"]').content=item.summary;
  setMeta('meta[property="og:title"]',"property","og:title",`${item.name}｜AI 创业灵感库`);
  setMeta('meta[property="og:description"]',"property","og:description",item.summary);
  setMeta('meta[property="og:type"]',"property","og:type","article");
  setMeta('meta[name="twitter:title"]',"name","twitter:title",`${item.name}｜AI 创业灵感库`);
  setMeta('meta[name="twitter:description"]',"name","twitter:description",item.summary);
  const navigation=item.sections.map((section,index)=>`<a href="#section-${index}">${escapeHtml(section.title.replace(/^[一二三四五六七八九十]+、/,""))}</a>`).join("");
  const sources=item.sources.map(source=>`<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)} ↗</a></li>`).join("");
  return `<header class="case-hero"><a class="back-link" href="./#cases">‹ 返回案例库</a><div class="case-kicker"><span>${escapeHtml(item.id)} · ${escapeHtml(item.publishedAt)}</span><span class="opportunity-badge">中国机会 ${item.chinaOpportunity}.0 / 5</span></div><p class="case-category">${escapeHtml(item.category)} · ${escapeHtml(item.businessModel)}</p><h1>${escapeHtml(item.name)}</h1><p class="case-hook">${escapeHtml(item.hook)}</p><div class="case-meta"><div><span>行业</span><strong>${escapeHtml(item.category)}</strong></div><div><span>创业模型</span><strong>${escapeHtml(item.businessModel)}</strong></div><div><span>主要客户</span><strong>${escapeHtml(item.customer)}</strong></div><div><span>收费方式</span><strong>${escapeHtml(item.pricing)}</strong></div></div></header><div class="article-layout"><aside class="article-aside"><div class="aside-box"><strong>本文目录</strong>${navigation}</div></aside><div class="article-body"><section class="lead-conclusion"><span>THE BIG IDEA</span><h2>一句话结论</h2><p>${escapeHtml(item.summary)}</p></section>${item.sections.map(renderSection).join("")}<section class="sources"><h2>事实来源</h2><p>以下链接用于核验项目与产品信息；市场判断部分为编辑分析。</p><ol class="source-list">${sources}</ol></section></div></div>`;
}
async function init(){try{const response=await fetch("data/cases.json");if(!response.ok)throw new Error();const data=await response.json();const slug=new URLSearchParams(location.search).get("slug")||data.cases.find(item=>item.status==="published")?.slug;const item=data.cases.find(entry=>entry.slug===slug&&entry.status==="published");if(!item)throw new Error();el("case-article").innerHTML=renderCase(item);el("case-article").hidden=false}catch{el("case-error").hidden=false}finally{el("case-loading").hidden=true}}
init();
