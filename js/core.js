export const FIELDS=['product_id','country','market','type','price','currency','unit','source','source_url','date','retrieved_at','data_type','verification','grade'];
const U={kg:['m',1],g:['m',.001],quintal:['m',100],tonne:['m',1000],L:['v',1],mL:['v',.001]};
export function validate(r){return FIELDS.every(f=>f==='grade'||f==='market'||String(r[f]??'').trim())&&+r.price>0&&/^(retail|wholesale)$/.test(r.type)&&/^[A-Z]{3}$/.test(r.currency)&&/^https?:\/\//.test(r.source_url)&&!isNaN(Date.parse(r.date))}
// price per target unit, or null when units are incompatible
export function perUnit(price,from,to){if(from===to)return+price;const a=U[from],b=U[to];return a&&b&&a[0]===b[0]?price*b[1]/a[1]:null}
export function parseCSV(t){const rows=[[]];let c='',q=false;t=t.replace(/^\uFEFF/,'').replace(/\r/g,'');
for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=x}else if(x=='"')q=true;else if(x==','){rows.at(-1).push(c);c=''}else if(x=='\n'){rows.at(-1).push(c);c='';rows.push([])}else c+=x}
rows.at(-1).push(c);const h=rows.shift();return rows.filter(r=>r.join('')).map(r=>Object.fromEntries(h.map((k,i)=>[k.trim(),(r[i]??'').trim()])))}
export const toCSV=a=>[FIELDS,...a.map(r=>FIELDS.map(f=>r[f]??''))].map(r=>r.map(v=>'"'+String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"').join(',')).join('\n');
