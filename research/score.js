const fs=require('fs');
const vol={};fs.readFileSync('volumes_uk.tsv','utf8').replace(/^﻿/,'').split(/\r?\n/).slice(1).forEach(l=>{const p=l.split('\t');vol[p[0]]=[p[1],p[7]];});
// deep list volumes (from 12 Dec run) not in volumes_uk
Object.assign(vol,{'annual leave calculator':['10K – 100K','£10.71'],'annual leave calculator uk':['1K – 10K','£15.53'],'pro rata holiday calculator':['1K – 10K','£5.02'],'holiday accrual calculator':['1K – 10K','£2.68'],'maternity leave calculator':['1K – 10K','£1.55'],'maternity pay calculator':['1K – 10K','£1.55'],'ssp calculator':['1K – 10K','£5.10'],'statutory sick pay calculator':['1K – 10K','£5.10'],'bradford factor calculator':['1K – 10K','£5.47'],'pro rata salary calculator':['1K – 10K','£4.41'],'timesheet template':['1K – 10K','£7.27'],'time card calculator':['1K – 10K','£4.04'],'hours calculator':['10K – 100K','£4.31'],'part time holiday calculator':['100 – 1K','£5'],'holiday entitlement calculator part time':['100 – 1K','£2.43'],'12.07 holiday pay':['100 – 1K','£2.82'],'shift pattern calculator':['100 – 1K','£2.03'],'paternity leave calculator':['100 – 1K','—'],'minimum wage calculator':['100 – 1K','£10.59'],'notice period calculator':['100 – 1K','—'],'toil calculator':['<100','—'],'bank holiday entitlement calculator':['<100','—'],'zero hours holiday calculator':['<100','—'],'irregular hours holiday calculator':['<100','—'],'holiday entitlement calculator hours':['<100','—']});
// strength classes
const STRONG=/(^|\.)gov\.uk|\.nhs\.(uk|scot)|acas|moneyhelper|citizensadvice|bma\.org|litrg|equity\.org|microsoft|intuit|xero|canva|sage\.com|brighthr|charliehr|breathehr|citation\.co\.uk|croner|timetastic|timeanddate|calculator\.net|calculatorsoup|omnicalculator|play\.google|apps\.apple|pinterest|amazon|toggl|getharvest|employmenthero|moorepay/;
const lines=fs.readFileSync('serp_idea1.tsv','utf8').replace(/^﻿/,'').trim().split(/\r?\n/);
const out=[];
for(const l of lines){const [q,aio,r]=l.split('\t'); const doms=(r||'').split(' , ').map(x=>x.split('/')[0]).filter(Boolean);
 const weak=doms.map((d,i)=>STRONG.test(d)?null:(i+1)+'.'+d).filter(Boolean);
 const weakTop5=doms.slice(0,5).filter(d=>!STRONG.test(d)).length;
 const v=vol[q]||['?','?'];
 const verdict= weakTop5>=2?'EASIER':weakTop5===1?'MEDIUM':weak.length>=2?'HARD (small sites only below #5)':'VERY HARD';
 out.push({q,v:v[0],bid:v[1],aio:!!aio,weakTop5,verdict,weak:weak.join(' ')});}
const order={'EASIER':0,'MEDIUM':1,'HARD (small sites only below #5)':2,'VERY HARD':3};
out.sort((a,b)=>order[a.verdict]-order[b.verdict]);
let md='| Keyword | UK vol/mo | Top bid | Small/independent sites on page 1 (position.domain) | Verdict |\n|---|---|---|---|---|\n';
out.forEach(o=>md+=`| ${o.q} | ${o.v} | ${o.bid} | ${o.weak||'none'} | ${o.verdict} |\n`);
fs.writeFileSync('idea1_competition.md',md); console.log(md);
