import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const Dv={e:'#DIV/0!'},Va={e:'#VALUE!'},Rf={e:'#REF!'},Nm={e:'#NAME?'},Na={e:'#N/A'},Nu={e:'#NUM!'},Ci={e:'#CIRC!'},ie=v=>v?.e,fl=Math.floor;
const R=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([\w.]+)|([<>=][=>]?|[-+*/^&%(),]))/y;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){
 let t=[],m;R.lastIndex=0;
 while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
 let i=0;const op=v=>t[i]?.[5]===v;
 const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
 const prim=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1)];
  if(x[3]){const p=x[3].replace(/\$/g,'').split(':').map(cv);return p[1]?['g',...p[0],...p[1]]:['r',...p[0]]}
  if(x[4]){const w=x[4];if(op('(')){i++;const a=[];while(!op(')'))a.push(cmp()),op(',')&&i++;i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}
  const e2=cmp();return i++,e2;
 };
 const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim(),pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a},pw=bin(pc,'^'),pd=bin(pw,'*/'),sm=bin(pd,'+-'),ct=bin(sm,'&'),cmp=bin(ct,'=<><><=>=>=');
 return cmp();
}
const days=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const civ=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
function wb(text){
 const M={},L=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=cv(ref);
  if(s[0]==='='){M[r*32+c]={a:parse(s.slice(1))};L.push([ref,c,r])}
  else M[r*32+c]={v:s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)};
 }
 const fi=x=>isFinite(x)?x:Nu,NT=/^(-?\d+)(%?)$/,tn=v=>typeof v=='number'?v:v===null?0:ie(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):Va)(NT.exec(v.trim())),tt=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'',tb=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??Va),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,oc=(a,b)=>{a===null&&(a=typeof b=='number'?0:typeof b=='string'?'':false);b===null&&(b=typeof a=='number'?0:typeof a=='string'?'':false);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a-b};
 const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a||x.b)return x.b?Ci:x.v;if(x.v===undefined)x.b=1,x.v=ev(x.a),x.b=0;return x.v},Q=n=>({g:n.slice(1),r:[n[1],n[2],n[1],n[2]]})[n[0]]??null,A=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o},ns=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?A(q):[tn(ev(n))]){if(ie(v))return v;typeof v=='number'&&o.push(v)}}return o};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=oc(x,v);if(t===0){if(o===0)return k}else if(o<=0)f=k;else break}return f},ni=(a,k)=>tn(ev(a[k])),sm2=x=>x.reduce((s,v)=>s+v,0),ex=(x,h)=>x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x[0]??0),agg=(a,f)=>(x=>ie(x)?x:f(x))(ns(a)),part=k=>a=>(v=>ie(v)?v:civ(fl(v)-25569)[k])(tn(ev(a[0]))),side=l=>a=>(t=>ie(t)?t:(n=>ie(n)?n:l?t.slice(0,n):n===0?'':t.slice(-n))(a[1]?ni(a,1):1))(tt(ev(a[0])));
 const F={__proto__:null,
  SUM:a=>agg(a,x=>sm2(x)),
  AVERAGE:a=>agg(a,x=>x.length?sm2(x)/x.length:Dv),
  MIN:a=>agg(a,x=>ex(x,0)),
  MAX:a=>agg(a,x=>ex(x,1)),
  COUNT:a=>a.reduce((n,x)=>{const q=Q(x);if(q)return n+A(q).reduce((m,v)=>m+(typeof v=='number'),0);const v=ev(x);return n+(!ie(tn(v))&&v!==null?1:0)},0),
  IF:a=>(c=>ie(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false)(tb(ev(a[0]))),
  VLOOKUP:a=>{
   const v=ev(a[0]);if(ie(v))return v;if(v===null)return Na;
   const q=Q(a[1]);if(!q)return Va;
   const c=ni(a,2);if(ie(c))return c;
   const ap=a[3]?tb(ev(a[3])):true;if(ie(ap))return ap;
   if(c+q[0]>q[2]+1)return Rf;
   const k=lk(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);
   if(k<0)return Na;
   return g(q[0]+c-1,q[1]+k);
  },
  INDEX:a=>{
   const q=Q(a[0]);if(!q)return Va;
   const r=ni(a,1),c=a[2]?ni(a,2):1;if(ie(r))return r;if(ie(c))return c;
   if(r<1)return Va;
   if(r+q[1]>q[3]+1||c+q[0]>q[2]+1)return Rf;
   return g(q[0]+c-1,q[1]+r-1);
  },
  MATCH:a=>{
   const v=ev(a[0]);if(ie(v))return v;if(v===null)return Na;
   const q=Q(a[1]);if(!q)return Va;
   let t=a[2]?ni(a,2):1;if(ie(t))return t;t=Math.sign(t);
   const k=lk(v,A(q),t);
   return k<0?Na:k+1;
  },
  CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[ev(n)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
  LEFT:side(1),
  RIGHT:side(0),
  LEN:a=>(t=>ie(t)?t:t.length)(tt(ev(a[0]))),
  DATE:a=>{
   const y=ni(a,0),m=ni(a,1),d=ni(a,2);if(ie(y)||ie(m)||ie(d))return ie(y)?y:ie(m)?m:d;
   if(y<1900)return Nu;
   const mo=y*12+m-1;return days(fl(mo/12),mo%12+1,d)+25569;
  },
  YEAR:part(0),
  MONTH:part(1),
  DAY:part(2),
 };
 function bn(op,a,b){
  if(op==='&')return(s=>ie(s)?s:(t=>ie(t)?t:s+t)(tt(b)))(tt(a))
  if('=<><><=>=>='.includes(op)){
   if(ie(a))return a;if(ie(b))return b;
   const o=oc(a,b);
   return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
  }
  const x=tn(a),y=tn(b);
  if(ie(x))return x;if(ie(y))return y;
  if(op==='/')return y===0?Dv:fi(x/y);
  if(op==='^')return x===0?(y===0?Nu:y<0?Dv:0):fi(Math.pow(x,y));
  return fi({'+':x+y,'-':x-y,'*':x*y}[op]);
 }
 function ev(n){
  const k=n[0],v={l:n[1],r:g(n[1],n[2]),g:Va,n:Nm}[k];
  if(v!==undefined)return v;
  if(k==='f'){const f=F[n[1]];return f?f(n[2]):Nm}
  if(k==='b')return bn(n[1],ev(n[2]),ev(n[3]));
  if(k==='p'){const x=tn(ev(n[1]));return ie(x)?x:x/100}
  return n[1]==='+'?ev(n[2]):(x=>ie(x)?x:x===0?0:-x)(tn(ev(n[2])));
 }
 const fm=v=>ie(v)?v.e:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+v;
 return L.map(x=>x[0]+'\t'+fm(g(x[1],x[2]))+'\n').join('');
}
for(const d of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',wb(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
