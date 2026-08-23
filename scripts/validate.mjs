import {readFile} from "node:fs/promises";
const path=new URL("../data/cases.json",import.meta.url);
const data=JSON.parse(await readFile(path,"utf8"));
const required=["id","slug","publishedAt","status","name","tagline","hook","summary","category","businessModel","customer","pricing","launchCost","chinaOpportunity","keywords","metrics","sections","sources"];
const ids=new Set(),slugs=new Set();const errors=[];
const allowedSectionFields=new Set(["title","paragraphs","quote","insights","china","facts","timeline","cards","flow","table","subsections","checklist","scorecard","methods","note"]);
const richCollections={facts:["label","value"],timeline:["stage","title","detail"],cards:["title","body"],subsections:["title"],scorecard:["label","score"],methods:["code","name","principle"]};
for(const [index,item] of data.cases.entries()){
  for(const field of required)if(item[field]===undefined||item[field]===null||item[field]==="")errors.push(`cases[${index}] 缺少 ${field}`);
  if(ids.has(item.id))errors.push(`重复 id: ${item.id}`);ids.add(item.id);
  if(slugs.has(item.slug))errors.push(`重复 slug: ${item.slug}`);slugs.add(item.slug);
  if(!/^P\d{3,}$/.test(item.id))errors.push(`id 格式错误: ${item.id}`);
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug))errors.push(`slug 格式错误: ${item.slug}`);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt)||Number.isNaN(Date.parse(`${item.publishedAt}T00:00:00Z`)))errors.push(`日期格式错误: ${item.publishedAt}`);
  if(!["draft","published","archived"].includes(item.status))errors.push(`状态错误: ${item.status}`);
  if(!Number.isInteger(item.chinaOpportunity)||item.chinaOpportunity<1||item.chinaOpportunity>5)errors.push(`中国机会评分错误: ${item.id}`);
  if(!Array.isArray(item.sections)||item.sections.length<4)errors.push(`章节不足: ${item.id}`);
  if(!Array.isArray(item.sources)||item.sources.length<1)errors.push(`来源不足: ${item.id}`);
  for(const [sectionIndex,section] of (item.sections||[]).entries()){
    if(!section.title)errors.push(`章节缺少标题: ${item.id} sections[${sectionIndex}]`);
    for(const field of Object.keys(section))if(!allowedSectionFields.has(field))errors.push(`未知章节字段: ${item.id} ${field}`);
    for(const [field,fields] of Object.entries(richCollections))for(const [entryIndex,entry] of (section[field]||[]).entries())for(const requiredField of fields)if(entry[requiredField]===undefined||entry[requiredField]===null||entry[requiredField]==="")errors.push(`章节组件缺少字段: ${item.id} ${field}[${entryIndex}].${requiredField}`);
    if(section.table&&(!Array.isArray(section.table.columns)||!Array.isArray(section.table.rows)||section.table.rows.some(row=>row.length!==section.table.columns.length)))errors.push(`表格列数不一致: ${item.id} sections[${sectionIndex}]`);
    for(const score of section.scorecard||[])if(!Number.isInteger(score.score)||score.score<1||score.score>5)errors.push(`章节评分错误: ${item.id} ${score.label}`);
  }
  for(const source of item.sources||[]){try{const url=new URL(source.url);if(!["http:","https:"].includes(url.protocol))throw new Error()}catch{errors.push(`来源链接错误: ${item.id}`)}}
}
if(errors.length){console.error(errors.join("\n"));process.exit(1)}
console.log(`验证通过：${data.cases.length} 个案例，${data.taxonomy.length} 个机会分类。`);
