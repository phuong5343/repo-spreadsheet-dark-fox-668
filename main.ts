import fs from"fs";
const e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output";
const Y=v=>Array.isArray(v);
const _v="#VALUE!",_d="#DIV/0!",_r="#REF!",_a="#N/A",_u="#NUM!";
const F=x=>isFinite(x)?x:[_u];
const th=v=>{if(Y(v))throw v;return v};
const rk=v=>"nsb".indexOf((typeof v)[0]);
const R=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=="number"||v==null)return v==null?0:v;if(Y(v))return v;if(typeof v=="boolean")return+v;let m=R.exec(v);return m?+m[1]/(m[5]?100:1):[_v]};
const T=v=>typeof v=="string"?v:v==null?"":Y(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":v==0?"0":`${+v.toPrecision(15)}`;
const B=v=>typeof v=="boolean"?v:Y(v)?v:v==null?false:typeof v=="number"?!!v:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:[_v];
const bl=(a,b)=>a==null?(typeof b=="number"?0:typeof b=="string"?"":false):a;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);let x=rk(a)-rk(b);if(x)return x;if(typeof a=="string")a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const lk=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x==null||Y(x)||rk(x)!==rk(v))continue;let o=ord(x,v);if(!t){if(!o)return i}else if(t>0?o<=0:o>=0)f=i;else break}return f};
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const K=s=>s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const ac=(a,x,y)=>a.length<x|a.length>y;
const tk=s=>s.match(/\d+(\.\d+)?|"([^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?(?![\w.(])|[A-Za-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),]/g);
const pf=(x,s,q)=>{let t=tk(x),i=0;const is=v=>t[i]==v;
const ex=p=>{let a=un();for(;;){let z=t[i]||"";let q="=<>&+-*/^".indexOf(z[0]);if(q<0)break;q=+"111233445"[q];if(q<p)break;i++;a=[5,z,a,ex(q+1)]}return a};
const pr=()=>{let x=t[i++];if(!x)throw 0;let c=x[0];if(+x==x)return[0,+x];if(c=='"')return[0,x.slice(1,-1).replaceAll('""','"')];if(c=="("){let z=ex(0);if(!is(")"))throw 0;i++;return z}if(/^\$?[A-Z]\$?\d/.test(x)&&t[i]!="("){let p=x.replace(/\$/g,"").split(":");if(p.length==1){let a=cr(p[0]);return s[s.push([1,a[0],a[1]])-1]}let a=cr(p[0]),b=cr(p[1]);return q[q.push([2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])])-1]}if(/^[A-Za-z_]/.test(x)){let u=x.toUpperCase();if(is("(")){i++;let g=[];if(!is(")")){g.push(ex(0));while(is(",")){i++;g.push(ex(0))}}if(!is(")"))throw 0;i++;return[4,u,g]}return u=="TRUE"?[0,true]:u=="FALSE"?[0,false]:[3,u]}throw 0};
const un=()=>{let s=1;while(is("-")||is("+"))s*=t[i++]=="-"?-1:1;let a=pr();while(is("%"))a=[7,a],i++;return s<0?[6,"-",a]:a};
let z=ex(0);if(i<t.length)throw 0;return z};
const solve=txt=>{let M={},L=[];
for(let ln of txt.split("\n")){if(!ln)continue;let w=ln.split("\t"),[c,r]=cr(w[0]),ct=w[1]||"",f=ct[0]=="=",a=null,s=[],q=[];if(f)try{a=pf(ct.slice(1),s,q)}catch{a=[2]}let o={c,r,f,a,s,q,k:w[0],v:K(ct)};M[r*32+c]=o;if(f)L.push(o)}
for(let o of L){let d=[];for(let x of o.s){let g=M[x[2]*32+x[1]];g&&g.f&&d.push(g)}for(let x of o.q)for(let g of L)g.c>=x[1]&&g.c<=x[3]&&g.r>=x[2]&&g.r<=x[4]&&d.push(g);o.d=d}
let G=0;for(let o of L){G++;let q=[o];while(q.length){let v=q.pop();for(let w of v.d){if(w===o){o.z=1;q.length=0;break}if(w.g!==G){w.g=G;q.push(w)}}}}
const V=(c,r)=>{let x=M[r*32+c];if(!x||!x.f)return x?x.v:null;if(x.z)return["#CIRC!"];if("m"in x)return x.m;let v;try{v=ev(x.a)}catch(e){v=Y(e)?e:[_v]}return x.m=v==null?0:v};
const rc=t=>{let o=[];for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)o.push(V(c,r));return o};
const qt=a=>{if(a[0]<1||a[0]>2)throw[_v];return a[0]==1?[a[1],a[2],a[1],a[2]]:[a[1],a[2],a[3],a[4]]};
const gn=a=>th(N(ev(a))),gi=a=>Math.trunc(gn(a));
const ag=(as,f)=>{for(let a of as){if(a[0]>0&&a[0]<3)for(let v of rc(qt(a)))f(v,1);else f(a,0)}};
const nums=as=>{let xs=[];ag(as,(v,g)=>{if(g)th(v),typeof v=="number"&&xs.push(v);else xs.push(th(N(ev(v))))});return xs};
const ev=n=>{if(n[0]<2)return n[0]?V(n[1],n[2]):n[1];if(n[0]>1&&n[0]<4)return[n[0]==2?_v:"#NAME?"];if(n[0]>5){let x=th(N(ev(n[0]==6?n[2]:n[1])));return n[0]==6?(x==0?0:-x):x/100}if(n[0]==5){let o=n[1],a=ev(n[2]);if(o=="&")return th(T(a))+th(T(ev(n[3])));if("=<>".includes(o[0])){th(a);let b=ev(n[3]);th(b);let r=ord(a,b);return eval("r"+(o=="="?"==":o=="<>"?"!=":o)+"0")}let x=th(N(a)),y=gn(n[3]);if(o=="/")return y==0?[_d]:F(x/y);if(o=="^"){let p=x**y;return x==0&&y==0||p!=p?[_u]:x==0&&y<0?[_d]:F(p)}return F(o=="+"?x+y:o=="-"?x-y:x*y)}let q=n[1],as=n[2];
if(q=="SUM"||q=="AVERAGE"||q=="MIN"||q=="MAX"){let xs=nums(as),s=xs.reduce((a,b)=>a+b,0);if(q=="SUM")return F(s);if(q=="AVERAGE")return xs.length?F(s/xs.length):[_d];return xs.length?(q=="MIN"?Math.min(...xs):Math.max(...xs)):0}if(q=="COUNT"){let c=0;ag(as,(v,g)=>{if(g){if(typeof v=="number")c++}else{let u;try{u=ev(v)}catch(e){u=e}if(typeof u=="number"||typeof u=="boolean"||typeof u=="string"&&!Y(N(u)))c++}});return c}if(q=="CONCAT"){let s="";ag(as,(v,g)=>{s+=th(T(g?v:ev(v)))});return s}if(q=="IF"){if(ac(as,2,3))return[_v];let c=th(B(ev(as[0])));if(c)return ev(as[1]);return as.length==3?ev(as[2]):false}if(q=="LEN"){if(as.length>1)return[_v];return th(T(ev(as[0]))).length}if(q=="LEFT"||q=="RIGHT"){if(as.length>2)return[_v];let t=th(T(ev(as[0]))),z=as.length==2?gi(as[1]):1;if(z<0)return[_v];return q=="LEFT"?t.slice(0,z):z==0?"":t.slice(-z)}if(q=="DATE"){if(as.length>3)return[_v];let p=[gi(as[0]),gi(as[1]),gi(as[2])];if(p[0]<1900||p[0]>9999)return[_u];let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return!(s<61||s>2958465)?s:[_u]}if(q=="YEAR"||q=="MONTH"||q=="DAY"){if(as.length>1)return[_v];let x=gn(as[0]);x=Math.floor(x);if(x<61||x>2958465)return[_u];let d=new Date((x-25569)*864e5);return q=="YEAR"?d.getUTCFullYear():q=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}if(q=="VLOOKUP"){if(ac(as,3,4))return[_v];let v=th(ev(as[0]));if(v==null)return[_a];let t=qt(as[1]),col=gi(as[2]),ap=as.length==4?th(B(ev(as[3]))):true;if(col<1)return[_v];if(col>t[2]-t[0]+1)return[_r];let j=lk(v,rc([t[0],t[1],t[0],t[3]]),ap?1:0);if(j<0)return[_a];return V(t[0]+col-1,t[1]+j)}if(q=="INDEX"){if(ac(as,2,3))return[_v];let t=qt(as[0]),rw=gi(as[1]),cl=1;if(as.length==3)cl=gi(as[2]);else if(t[1]==t[3]&&t[2]>t[0]){cl=rw;rw=1}if(rw<1||cl<1)return[_v];if(rw>t[3]-t[1]+1||cl>t[2]-t[0]+1)return[_r];return V(t[0]+cl-1,t[1]+rw-1)}if(q=="MATCH"){if(ac(as,2,3))return[_v];let v=th(ev(as[0]));if(v==null)return[_a];let t=qt(as[1]),z=1;if(as.length==3){z=gi(as[2]);z=Math.sign(z)}if(t[1]!=t[3]&&t[0]!=t[2])return[_a];let j=lk(v,rc(t),z);return j<0?[_a]:j+1}return["#NAME?"]};
return L.map(o=>{let v=V(o.c,o.r);return o.k+"\t"+(Y(v)?v[0]:typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?JSON.stringify(v):v+"")+"\n"}).join("")};
for(let id of fs.readdirSync(I)){fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",solve(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
