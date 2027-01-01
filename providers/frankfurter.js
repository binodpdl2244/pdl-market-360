// https://frankfurter.dev/docs/  free, no key
export async function getRate(base,quote){
 if(base===quote)return{rate:1,date:null};
 const r=await fetch(`https://api.frankfurter.dev/v2/rate/${base}/${quote}`,{signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('HTTP '+r.status);
 const d=await r.json();if(!(d.rate>0))throw Error('No rate');return d;
}
