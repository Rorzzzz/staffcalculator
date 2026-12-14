const fs=require('fs');
const serps={};
fs.readFileSync('serp_idea1.tsv','utf8').replace(/^﻿/,'').trim().split(/\r?\n/).forEach(l=>{const [q,,r]=l.split('\t');serps[q]=(r||'').split(' , ').map(x=>x.split('/')[0]).filter(Boolean);});
// product keywords from findings table
const f=fs.readFileSync('findings.md','utf8'); const sec=f.split('remaining 15 product keywords')[1]||'';
sec.split('\n').filter(l=>/^\| [a-z]/.test(l)&&!/^\| Keyword/.test(l)).forEach(l=>{const p=l.split('|').map(s=>s.trim());serps[p[1]]=p[2].split(',').map(s=>s.trim().replace(/ \(#1\)/,'').split(' ')[0]).filter(s=>/\./.test(s)||/^[a-z]/.test(s));});
const stats={};
for(const [q,doms] of Object.entries(serps)) doms.forEach((d,i)=>{d=d.replace(/^www\./,'');(stats[d]=stats[d]||{n:0,pos:[],qs:[]});stats[d].n++;stats[d].pos.push(i+1);stats[d].qs.push(q);});
const big=/(^|\.)gov\.uk$|nhs|acas|moneyhelper|microsoft|google|apple|amazon|youtube|reddit|pinterest|canva|xero|intuit|sage\.com|capterra|notion|etsy|fsb\.org|tuc\.org|turn2us|nibusinessinfo|equity\.org|litrg|bma\.org|indeedflex|unilever|theaccessgroup/;
const rows=Object.entries(stats).filter(([d])=>!big.test(d)).map(([d,s])=>({d,n:s.n,avg:(s.pos.reduce((a,b)=>a+b,0)/s.n).toFixed(1),best:Math.min(...s.pos)}));
rows.sort((a,b)=>b.n-a.n||a.avg-b.avg);
console.log('keywords:',Object.keys(serps).length,'independent/brand domains:',rows.length);
rows.forEach(r=>console.log(`${r.d}\t${r.n}\tavg ${r.avg}\tbest ${r.best}`));
fs.writeFileSync('name_domains.json',JSON.stringify(rows));
