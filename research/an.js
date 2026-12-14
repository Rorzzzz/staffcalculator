const fs=require('fs');
const lines=fs.readFileSync('volumes_uk.tsv','utf8').replace(/^﻿/,'').trim().split(/\r?\n/);
const h=lines[0].split('\t'); const rows=lines.slice(1).map(l=>{const p=l.split('\t');const o={};h.forEach((k,i)=>o[k]=p[i]);return o;});
const c={}; rows.forEach(r=>c[r.volume]=(c[r.volume]||0)+1); console.log(c);
const order=['1M – 10M','100K – 1M','10K – 100K','1K – 10K'];
const bid=x=>parseFloat((x||'').replace(/[£,]/g,''))||0;
const big=rows.filter(r=>order.includes(r.volume)).sort((a,b)=>order.indexOf(a.volume)-order.indexOf(b.volume)||bid(b.bid_high)-bid(a.bid_high));
console.log(big.length);
big.forEach(r=>console.log([r.keyword,r.volume,r.yoy,r.competition,r.bid_high].join('\t')));
