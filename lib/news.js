import Parser from 'rss-parser';
const sources=[
['BBC World','https://feeds.bbci.co.uk/news/world/rss.xml','Global'],
['BBC US','https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml','USA'],
['Kansas Reflector','https://kansasreflector.com/feed/','Kansas'],
['Quanta','https://www.quantamagazine.org/feed/','Science'],
['NASA','https://www.nasa.gov/feed/','Space'],
['MIT Technology Review','https://www.technologyreview.com/feed/','AI'],
['ScienceDaily','https://www.sciencedaily.com/rss/top/science.xml','Science'],
['FDA','https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml','Medicine']];
const major=/\b(breakthrough|first-ever|landmark|discovery|discovers|discovered|unprecedented|invasion|ceasefire|earthquake|emergency|evacuation|outbreak|nuclear|sanctions|supreme court|missile|war|fusion|riemann|millennium prize|quantum|cure|federal shutdown|tornado|state of emergency)\b/i;
const strong=/\b(riemann|millennium prize|invasion|nuclear attack|state of emergency|ceasefire|landmark|breakthrough|first-ever|unprecedented)\b/i;
const noise=/\b(celebrity|horoscope|shopping|review:|opinion:|deals|gift guide|sports scores)\b/i;
export function rank(title,summary,category,age){const s=title+' '+summary;return Math.max(0,Math.min(100,30+(major.test(title)?30:major.test(s)?15:0)+(strong.test(title)?20:0)+(['AI','Science','Kansas'].includes(category)?10:5)+(age<24?10:age<72?5:0)-(noise.test(s)?50:0)));}
export async function collect(){const parser=new Parser({timeout:7000});const results=await Promise.allSettled(sources.map(async ([source,url,category])=>{const feed=await parser.parseURL(url);return feed.items.slice(0,35).flatMap(i=>{const date=new Date(i.isoDate||i.pubDate||'');const age=(Date.now()-date.getTime())/3600000; if(!i.title||!i.link||!/^https?:\/\//i.test(i.link)||!Number.isFinite(age)||age>168||age< -2)return [];const summary=(i.contentSnippet||'').replace(/\s+/g,' ').slice(0,240);return [{title:i.title,link:i.link,source,category,date:date.toISOString(),summary,score:rank(i.title,summary,category,age)}]})}));const seen=new Set();const articles=results.flatMap(r=>r.status==='fulfilled'?r.value:[]).sort((a,b)=>b.score-a.score||b.date.localeCompare(a.date)).filter(a=>{const key=a.title.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();if(seen.has(key))return false;seen.add(key);return true});return {articles,updated:new Date().toISOString(),available:results.filter(r=>r.status==='fulfilled').length,total:sources.length};}