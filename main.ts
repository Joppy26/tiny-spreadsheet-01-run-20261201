import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I='/input',O='/output';
const[D,V,R,M,A,U,K]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',F=x=>isFinite(x)?x:U;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(\.\d*)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[7]==v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][7]))a=[6,t[i++][7],a,n()];return a};
const pr=()=>{let q=t[i++];if(q[1])return[0,+q[1]];if(q[3])return[0,q[3].slice(1,-1).replaceAll('""','"')];if(q[5]){let p=q[5].replaceAll('$','').split(':'),a=at(p[0]),c=p[1]?at(p[1]):a;return[1,a[0],a[1],c[0],c[1],p[1]?0:1]}
if(q[6]){let w=q[6].toUpperCase();if(o('(')){let a=[];for(i++;!o(')');o(',')&&i++)a.push(cm());i++;return[5,w,a]}return[0,w=='TRUE'?true:w=='FALSE'?false:M]}
let e=cm();i++;return e};
const un=()=>o('-')?(i++,[3,un()]):o('+')?(i++,un()):pr();
const pc=()=>{let a=un();while(o('%')){i++;a=[6,'/',a,[0,100]]}return a};
const cm=b(b(b(b(b(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
return cm()}
function W(x){let C=new Map(),Fm=[];
for(let l of x.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),c={k:+r.slice(1)*32+r.charCodeAt(0)-64,rf:r};if(s[0]=='='){c.a=P(s.slice(1));Fm.push(c)}else c.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&!isNaN(+s)?+s:s;C.set(c.k,c)}
const wl=(n,o)=>{if(n[0]==1){for(let y=n[2];y<=n[4];y++)for(let z=n[1];z<=n[3];z++){let c=C.get(y*32+z);c?.a&&o.add(c)}}else for(let a of n[0]==6?[n[2],n[3]]:n[0]==3?[n[1]]:n[0]==5?n[2]:[])wl(a,o)};
for(let f of Fm){let o=new Set();wl(f.a,o);f.d=o}
for(let f of Fm){let s=new Set(f.d);for(let w of s)for(let v of w.d)s.add(v);if(s.has(f))f.c=1}
const NT=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?+v:(m=>m?m[4]?+m[1]/100:+m[1]:V)(NT.exec(v.trim()));
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v===null?typeof t=='number'?0:typeof t=='string'?'':false:v;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0};
const wn=x=>{let v=N(ev(x));return E(v)?v:Math.trunc(v)};
const g=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a||x.c)return x.c?K:x.v;x.v??=(ev(x.a)??0);return x.v};
const al=(q,k)=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=k||q[1];c<=(k||q[3]);c++)o.push(g(c,r));return o};
const ns=a=>{let o=[];for(let x of a){if(x[0]==1){for(let v of al(x)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(x));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||E(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const ag=(a,k)=>{let x=ns(a);if(E(x))return x;let s=0,m=x.length?x[0]:0;for(let y of x){s+=y;if(k>1&&(k==2?y<m:y>m))m=y}return k<2?(k?x.length?F(s/x.length):D:F(s)):m};
const cn=v=>typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v));
const H={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),COUNT:a=>{let n=0;for(let x of a){if(x[0]==1)for(let v of al(x))n+=typeof v=='number';else n+=cn(ev(x))}return n},IF:a=>(c=>E(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false)(B(ev(a[0]))),VLOOKUP:a=>{let v=ev(a[0]);if(E(v)||v===null)return v===null?A:v;if(a[1][0]!=1)return V;let q=a[1],c=wn(a[2]);if(E(c))return c;let p=a.length==4?B(ev(a[3])):true;if(E(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?V:R;let j=lk(v,al(q,q[1]),p?1:0);return j<0?A:g(q[1]+c-1,q[2]+j)},INDEX:a=>{if(a[0][0]!=1)return V;let q=a[0],r=wn(a[1]);if(E(r))return r;let c=a.length==3?wn(a[2]):1;if(E(c))return c;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V:R;return g(q[1]+c-1,q[2]+r-1)},MATCH:a=>{let v=ev(a[0]);if(E(v)||v===null)return v===null?A:v;if(a[1][0]!=1)return V;let q=a[1],t=a.length==3?wn(a[2]):1;if(E(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return A;let k=lk(v,al(q),t);return k<0?A:k+1},CONCAT:a=>{let s='';for(let x of a)for(let v of x[0]==1?al(x):[ev(x)]){let t=T(v);if(E(t))return t;s+=t}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(t=>E(t)?t:t.length)(T(ev(a[0]))),DATE:a=>{let p=[wn(a[0]),wn(a[1]),wn(a[2])];for(let v of p)if(E(v))return v;let[y,m,d]=p;if(y<1900||y>9999)return U;let s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){let t=T(ev(a[0]));if(E(t))return t;let n=a.length==2?wn(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return n[5]?g(n[1],n[2]):V;case 3:{let x=N(ev(n[1]));return E(x)?x:-x||0}case 5:{let f=H[n[1]];return f?f(n[2]):M}case 6:{let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){let s=T(a);if(E(s))return s;let t=T(b);return E(t)?t:s+t}if(/^[<>=]/.test(o)){if(E(a))return a;if(E(b))return b;let c=od(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}let x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;if(o=='/')return y==0?D:F(x/y);if(o!='^')return F(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0)return y==0?U:y<0?D:0;let p=Math.pow(x,y);return p!=p?U:F(p)}}}
const fm=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
return Fm.map(f=>`${f.rf}\t${fm(g(f.k%32,f.k/32|0))}\n`).join('')}
for(let id of readdirSync(I)){let d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt')+''))}
