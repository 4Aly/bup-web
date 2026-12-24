const j=`files`,cr=`handles`;let na=null;async function rc(e,t,n){let r=(await(na??=new Promise((e,t)=>{let n=indexedDB.open(`bup`,1);n.onupgradeneeded=()=>{n.result.createObjectStore(j),n.result.createObjectStore(cr)},n.onsuccess=()=>e(n.result),n.onerror=()=>{na=null,t(/* @__PURE__ */ Error(`BUP can't store files in this browser. Leave private browsing, or allow this site to store data`))}}))).transaction(e,t),i=n(r.objectStore(e));return new Promise((e,t)=>{r.oncomplete=()=>e(i.result),r.onerror=r.onabort=()=>t(r.error?.name===`QuotaExceededError`?/* @__PURE__ */ Error(`The browser has no space left for BUP. Clear the render history or free some disk space`):r.error??/* @__PURE__ */ Error(`Storage failed`))})}const i=e=>e.split(`/`).pop();async function a(e){let[,,t,,...n]=e.split(`/`),r=await rc(cr,`readonly`,e=>e.get(t));if(!r)throw Error(`Choose the output folder again`);return{handle:r,inside:n}}async function o(e,t){let{handle:n,inside:r}=await a(e);if(n.kind===`file`)return n;let i=n;for(let e of r.slice(0,-1))i=await i.getDirectoryHandle(e,{create:t});return i.getFileHandle(r.at(-1),{create:t})}const s=e=>e.startsWith(`/disk/`);async function c(e){let t=s(e)?await o(e,!1).then(e=>e.getFile()).catch(()=>void 0):await rc(j,`readonly`,t=>t.get(e));if(!t)throw Error(`BUP no longer has this file: ${i(e)}. Add it again`);return t}const l=async e=>new Uint8Array(await(await c(e)).arrayBuffer());async function u(e,t){let n=t instanceof Blob?t:new Blob([t]);if(!s(e)){await rc(j,`readwrite`,t=>t.put(n,e));return}let r=await(await o(e,!0)).createWritable();await r.write(n),await r.close()}async function d(e){return s(e)?o(e,!1).then(()=>!0,()=>!1):await rc(j,`readonly`,t=>t.count(e))>0}const f=async e=>await rc(j,`readonly`,t=>t.getAllKeys((e=>IDBKeyRange.bound(`${e}/`,`${e}0`))(e))),p=e=>e===0?1:Math.sin(Math.PI*e)/(Math.PI*e),m={box:[.5,e=>+(e>-.5&&e<=.5)],bilinear:[1,e=>Math.max(1-Math.abs(e),0)],bicubic:[2,e=>(e=Math.abs(e))<1?(1.5*e-2.5)*e*e+1:e<2?((-.5*e+2.5)*e-4)*e+2:0],lanczos:[3,e=>e>-3&&e<3?p(e)*p(e/3):0]};function h(e,t,n){let[r,i]=m[n],a=e/t,o=Math.max(a,1),s=r*o,c=Math.ceil(s)*2+1,l=new Int32Array(t),u=new Float32Array(t*c);for(let n=0;n<t;n++){let t=(n+.5)*a,r=Math.max(Math.trunc(t-s+.5),0),d=Math.min(Math.trunc(t+s+.5),e),f=0;for(let e=r;e<d;e++){let a=i((e-t+.5)/o);u[n*c+e-r]=a,f+=a}for(let e=0;e<c;e++)u[n*c+e]/=f||1;l[n]=r}return{start:l,n:c,k:u}}function g(e,t,n,r,i,a,o){let s=h(t,i,o),c=h(n,a,o),l=new Float32Array(i*n*r),u=new Float32Array(i*a*r);for(let a=0;a<n;a++)for(let n=0;n<i;n++){let o=s.start[n],c=(a*i+n)*r;for(let i=0;i<s.n&&o+i<t;i++){let u=s.k[n*s.n+i];if(u===0)continue;let d=(a*t+o+i)*r;for(let t=0;t<r;t++)l[c+t]+=e[d+t]*u}}let d=i*r;for(let e=0;e<a;e++)for(let t=0,r=c.start[e];t<c.n&&r+t<n;t++){let n=c.k[e*c.n+t];if(n!==0)for(let i=0,a=(r+t)*d,o=e*d;i<d;i++)u[o+i]+=l[a+i]*n}return u}const _=(e,t,n)=>Math.min(Math.floor((e+.5)*t/n),t-1);function v(e,t,n){let r=e,i=t,a=0,o=0;for(let s=0,c=0;s<t;s++)for(let t=0;t<e;t++,c++)n(c)&&(t<r&&(r=t),s<i&&(i=s),t>=a&&(a=t+1),o=s+1);return a?[r,i,a,o]:null}var y=class e{w;h;data;constructor(e,t,n){this.w=e,this.h=t,this.data=n??new Uint8Array(e*t)}copy(){return new e(this.w,this.h,this.data.slice())}rect(e,t,n,r,i=255){for(let a=Math.max(t,0);a<Math.min(t+r,this.h);a++)this.data.fill(i,a*this.w+Math.max(e,0),a*this.w+Math.min(e+n,this.w));return this}paste(e,t,n,r=!1){for(let i=Math.max(-n,0);i<e.h&&n+i<this.h;i++)for(let a=Math.max(-t,0);a<e.w&&t+a<this.w;a++){let o=e.data[i*e.w+a],s=(n+i)*this.w+t+a;(!r||o>this.data[s])&&(this.data[s]=o)}return this}lighter(e){for(let t=0;t<this.data.length;t++)e.data[t]>this.data[t]&&(this.data[t]=e.data[t]);return this}minus(e){for(let t=0;t<this.data.length;t++)this.data[t]=Math.max(this.data[t]-e.data[t],0);return this}times(e){for(let t=0;t<this.data.length;t++)this.data[t]=Math.trunc(this.data[t]*e);return this}crop([t,n,r,i]){return new e(r-t,i-n).paste(this,-t,-n)}box(){return v(this.w,this.h,e=>this.data[e]>0)}nearest(t,n){let r=new e(t,n);for(let e=0;e<n;e++){let i=_(e,this.h,n)*this.w;for(let n=0;n<t;n++)r.data[e*t+n]=this.data[i+_(n,this.w,t)]}return r}resize(t,n,r=`lanczos`){return t===this.w&&n===this.h?this.copy():new e(t,n,Uint8Array.from(g(this.data,this.w,this.h,1,t,n,r),e=>Math.min(Math.max(Math.round(e),0),255)))}grow(t){if(!(t=Math.max(Math.round(t),0)))return this.copy();let n=(e,n,r,i,a)=>{let o=new Uint8Array(e.length),s=new Int32Array(r);for(let c=0;c<n;c++){let n=0,l=0;for(let u=0;u<r+t;u++){if(u<r){let t=e[c*a+u*i];for(;l>n&&e[c*a+s[l-1]*i]<=t;)l--;s[l++]=u}if(u>=t){for(;s[n]<u-2*t;)n++;o[c*a+(u-t)*i]=e[c*a+s[n]*i]}}}return o};return new e(this.w,this.h,n(n(this.data,this.h,this.w,1,this.w),this.w,this.h,this.w,1))}blur(t){let n=Math.sqrt(12*t*t/3+1),r=Math.floor((n-1)/2),i=(2*r+1)*(r*(r+1)-t*t)/(6*(t*t/3-(r+1)*(r+1))),a=1/(2*r+1+2*i),o=Float32Array.from(this.data),s=(e,t,n,s)=>{let c=new Float32Array(o.length);for(let l=0;l<e;l++){let e=e=>o[l*s+Math.min(Math.max(e,0),t-1)*n],u=0;for(let t=-r;t<=r;t++)u+=e(t);for(let o=0;o<t;o++)c[l*s+o*n]=(u+i*(e(o-r-1)+e(o+r+1)))*a,u+=e(o+r+1)-e(o-r)}o=c};for(let e=0;e<3;e++)s(this.h,this.w,1,this.w);for(let e=0;e<3;e++)s(this.w,this.h,this.w,1);return new e(this.w,this.h,Uint8Array.from(o,e=>Math.min(Math.round(e),255)))}},b=class e{w;h;data;constructor(e,t,n){this.w=e,this.h=t,this.data=n??new Uint8ClampedArray(e*t*4)}copy(){return new e(this.w,this.h,this.data.slice())}fill(e,t,n,r=255){for(let i=0;i<this.data.length;i+=4)this.data[i]=e,this.data[i+1]=t,this.data[i+2]=n,this.data[i+3]=r;return this}transparent(){for(let e=3;e<this.data.length;e+=4)if(this.data[e]<255)return!0;return!1}alpha(){let e=new y(this.w,this.h);for(let t=0;t<e.data.length;t++)e.data[t]=this.data[t*4+3];return e}setAlpha(e){for(let t=0;t<e.data.length;t++)this.data[t*4+3]=e.data[t];return this}crop([t,n,r,i]){let a=new e(r-t,i-n);for(let e=0;e<a.h;e++)a.data.set(this.data.subarray(((n+e)*this.w+t)*4,((n+e)*this.w+r)*4),e*a.w*4);return a}trimmed(){let e=v(this.w,this.h,e=>this.data[e*4+3]>0);return e?this.crop(e):this}flipped(t=!1){let n=new e(this.w,this.h),r=new Uint32Array(this.data.buffer),i=new Uint32Array(n.data.buffer);for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++)i[e*this.w+n]=r[t?(this.h-1-e)*this.w+n:e*this.w+this.w-1-n];return n}nearest(t,n){let r=new e(t,n),i=new Uint32Array(this.data.buffer),a=new Uint32Array(r.data.buffer);for(let e=0;e<n;e++){let r=_(e,this.h,n)*this.w;for(let n=0;n<t;n++)a[e*t+n]=i[r+_(n,this.w,t)]}return r}resize(t,n,r=`lanczos`){if(t=Math.max(Math.round(t),1),n=Math.max(Math.round(n),1),t===this.w&&n===this.h)return this.copy();let i=new Float32Array(this.data.length),a=this.data;for(let e=0;e<a.length;e+=4){let t=a[e+3]/255;i[e]=a[e]*t,i[e+1]=a[e+1]*t,i[e+2]=a[e+2]*t,i[e+3]=a[e+3]}let o=g(i,this.w,this.h,4,t,n,r),s=new e(t,n);for(let e=0;e<o.length;e+=4){let t=o[e+3]/255;t>0&&(s.data[e]=o[e]/t,s.data[e+1]=o[e+1]/t,s.data[e+2]=o[e+2]/t,s.data[e+3]=o[e+3])}return s}mix(e,t,n,r,i){let a=this.data,o=a[e+3];if(i>=255||o===0){a[e]=t,a[e+1]=n,a[e+2]=r,a[e+3]=i;return}let s=i/255,c=o/255*(1-s),l=s+c;a[e]=(t*s+a[e]*c)/l,a[e+1]=(n*s+a[e+1]*c)/l,a[e+2]=(r*s+a[e+2]*c)/l,a[e+3]=l*255}over(e,t=0,n=0){for(let r=Math.max(-n,0);r<e.h&&n+r<this.h;r++)for(let i=Math.max(-t,0);i<e.w&&t+i<this.w;i++){let a=(r*e.w+i)*4,o=e.data[a+3];o&&this.mix(((n+r)*this.w+t+i)*4,e.data[a],e.data[a+1],e.data[a+2],o)}return this}paint(e,t,n=0,r=0){let[i,a,o]=[0,1,2].map(t=>Math.trunc(Math.min(Math.max(e[t],0),255)));for(let e=Math.max(-r,0);e<t.h&&r+e<this.h;e++)for(let s=Math.max(-n,0);s<t.w&&n+s<this.w;s++){let c=t.data[e*t.w+s];c&&this.mix(((r+e)*this.w+n+s)*4,i,a,o,c)}return this}};const x=(e,t,n)=>Math.min(Math.max(e,t),n);function S(e){let t=(Math.imul(e,0x9e3779b1)^0x5bd1e995)>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function C(e,t){let n=t/100*(e.length-1),r=Math.floor(n);return e[r]+(e[Math.min(r+1,e.length-1)]-e[r])*(n-r)}var w=Uint8Array,T=Uint16Array,E=Int32Array,D=new w([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),O=new w([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),k=new w([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),A=function(e,t){for(var n=new T(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new E(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},e=A(D,2),M=e.b,ee=e.r;M[28]=258,ee[258]=28;for(var N=A(O,0),P=N.b,F=N.r,I=new T(32768),L=0;L<32768;++L){var R=(L&43690)>>1|(L&21845)<<1;R=(R&52428)>>2|(R&13107)<<2,R=(R&61680)>>4|(R&3855)<<4,I[L]=((R&65280)>>8|(R&255)<<8)>>1}for(var z=(function(e,t,n){for(var r=e.length,i=0,a=new T(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new T(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new T(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[I[d]>>c]=l}else for(s=new T(r),i=0;i<r;++i)e[i]&&(s[i]=I[o[e[i]-1]++]>>15-e[i]);return s}),B=new w(288),L=0;L<144;++L)B[L]=8;for(var L=144;L<256;++L)B[L]=9;for(var L=256;L<280;++L)B[L]=7;for(var L=280;L<288;++L)B[L]=8;for(var V=new w(32),L=0;L<32;++L)V[L]=5;var te=/*#__PURE__*/ z(B,9,0),H=/*#__PURE__*/ z(B,9,1),ne=/*#__PURE__*/ z(V,5,0),re=/*#__PURE__*/ z(V,5,1),ie=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},U=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ae=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},oe=function(e){return(e+7)/8|0},se=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new w(e.subarray(t,n))},ce=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],W=function(e,t,n){var r=Error(t||ce[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,W),!n)throw r;return r},le=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new w(0):n.subarray(0,t.b||0);s&&(n=new w(i*3));var _=function(e){var t=n.length;if(e>t){var r=new w(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=U(e,d,1);var v=U(e,d+1,3);if(d+=3,!v){var y=oe(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&W(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=H,m=re,h=9,g=5;else if(v==2){var S=U(e,d,31)+257,C=U(e,d+10,15)+4,T=S+U(e,d+5,31)+1;d+=14;for(var E=new w(T),A=new w(19),j=0;j<C;++j)A[k[j]]=U(e,d+j*3,7);d+=C*3;for(var ee=ie(A),N=(1<<ee)-1,F=z(A,ee,1),j=0;j<T;){var I=F[U(e,d,N)];d+=I&15;var y=I>>4;if(y<16)E[j++]=y;else{var L=0,R=0;for(y==16?(R=3+U(e,d,3),d+=2,L=E[j-1]):y==17?(R=3+U(e,d,7),d+=3):y==18&&(R=11+U(e,d,127),d+=7);R--;)E[j++]=L}}var B=E.subarray(0,S),V=E.subarray(S);h=ie(B),g=ie(V),p=z(B,h,1),m=z(V,g,1)}else W(1);if(d>o){c&&W(0);break}}l&&_(f+131072);for(var te=(1<<h)-1,ne=(1<<g)-1,ce=d;;ce=d){var L=p[ae(e,d)&te],le=L>>4;if((d+=L&15)>o){c&&W(0);break}if(L||W(2),le<256)n[f++]=le;else if(le==256){ce=d,p=null;break}else{var G=le-254;if(le>264){var j=le-257,ue=D[j];G=U(e,d,(1<<ue)-1)+M[j],d+=ue}var de=m[ae(e,d)&ne],et=de>>4;de||W(3),d+=de&15;var V=P[et];if(et>3){var ue=O[et];V+=ae(e,d)&(1<<ue)-1,d+=ue}if(d>o){c&&W(0);break}l&&_(f+131072);var tt=f+G;if(f<V){var nt=a-V,rt=Math.min(V,tt);for(nt+f<0&&W(3);f<rt;++f)n[f]=r[nt+f]}for(;f<tt;++f)n[f]=n[f-V]}}t.l=p,t.p=ce,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?se(n,0,f):n.subarray(0,f)},G=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},ue=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},de=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new w(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new T(p+1),h=et(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new w(m),l:h}},et=function(e,t,n){return e.s==-1?Math.max(et(e.l,t,n+1),et(e.r,t,n+1)):t[e.s]=n},tt=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new T(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},nt=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},rt=function(e,t,n){var r=n.length,i=oe(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},it=function(e,t,n,r,i,a,o,s,c,l,u){G(t,u++,n),++i[256];for(var d=de(i,15),f=d.t,p=d.l,m=de(a,15),h=m.t,g=m.l,_=tt(f),v=_.c,y=_.n,b=tt(h),x=b.c,S=b.n,C=new T(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var E=de(C,7),A=E.t,j=E.l,M=19;M>4&&!A[k[M-1]];--M);var ee=l+5<<3,N=nt(i,B)+nt(a,V)+o,P=nt(i,f)+nt(a,h)+o+14+3*M+nt(C,A)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&ee<=N&&ee<=P)return rt(t,u,e.subarray(c,c+l));var F,I,L,R;if(G(t,u,1+(P<N)),u+=2,P<N){F=z(f,p,0),I=f,L=z(h,g,0),R=h;var H=z(A,j,0);G(t,u,y-257),G(t,u+5,S-1),G(t,u+10,M-4),u+=14;for(var w=0;w<M;++w)G(t,u+3*w,A[k[w]]);u+=3*M;for(var re=[v,x],ie=0;ie<2;++ie)for(var U=re[ie],w=0;w<U.length;++w){var ae=U[w]&31;G(t,u,H[ae]),u+=A[ae],ae>15&&(G(t,u,U[w]>>5&127),u+=U[w]>>12)}}else F=te,I=B,L=ne,R=V;for(var w=0;w<s;++w){var oe=r[w];if(oe>255){var ae=oe>>18&31;ue(t,u,F[ae+257]),u+=I[ae+257],ae>7&&(G(t,u,oe>>23&31),u+=D[ae]);var se=oe&31;ue(t,u,L[se]),u+=R[se],se>3&&(ue(t,u,oe>>5&8191),u+=O[se])}else ue(t,u,F[oe]),u+=I[oe]}return ue(t,u,F[256]),u+I[256]},at=/*#__PURE__*/ new E([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ot=/*#__PURE__*/ new w(0),st=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new w(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=at[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new T(32768),_=a.h||new T(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new E(25e3),S=new T(288),C=new T(32),k=0,A=0,j=a.i||0,M=0,N=d;j+2<o;++j){var P=b(j),I=j&32767,L=_[P];if(g[I]=L,_[P]=I,d<=j){var R=o-j;if((k>7e3||M>24576)&&(R>423||!l)){u=it(e,c,0,x,S,C,A,M,N,j-N,u),M=k=A=0,N=j;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)C[z]=0}var B=2,V=0,te=m,H=I-L&32767;if(R>2&&P==b(j-H))for(var ne=Math.min(p,R)-1,re=Math.min(32767,j),ie=Math.min(258,R);H<=re&&--te&&I!=L;){if(e[j+B]==e[j+B-H]){for(var U=0;U<ie&&e[j+U]==e[j+U-H];++U);if(U>B){if(B=U,V=H,U>ne)break;for(var ae=Math.min(H,U-2),ce=0,z=0;z<ae;++z){var W=j-H+z&32767,le=W-g[W]&32767;le>ce&&(ce=le,L=W)}}}I=L,L=g[I],H+=I-L&32767}if(V){x[M++]=268435456|ee[B]<<18|F[V];var G=ee[B]&31,ue=F[V]&31;A+=D[G]+O[ue],++S[257+G],++C[ue],d=j+B,++k}else x[M++]=e[j],++S[e[j]]}}for(j=Math.max(j,d);j<o;++j)x[M++]=e[j],++S[e[j]];u=it(e,c,l,x,S,C,A,M,N,j-N,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=j)}else{for(var de=Math.max(o,d+l),j=d;j<de;j+=65535){var et=j+65535;et>=o&&(c[u/8|0]=l,et=o),u=rt(c,u+1,e.subarray(j,et))}a.i=o}return se(s,0,r+oe(u)+i)},ct=/*#__PURE__*/ (function(){for(var e=/* @__PURE__ */ new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),lt=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=ct[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},ut=function(){var e=1,t=0;return{p:function(n){for(var r=e,i=t,a=n.length|0,o=0;o!=a;){for(var s=Math.min(o+2655,a);o<s;++o)i+=r+=n[o];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}e=r,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},dt=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new w(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return st(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},en=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},tn=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&en(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},nn=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&W(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},rn=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},an=function(e){return 10+(e.filename?e.filename.length+1:0)},on=function(e,t){var n=t.level,r=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=r<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=ut();i.p(t.dictionary),en(e,2,i.d())}},sn=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&W(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&W(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function cn(e,t){t||={};var n=lt(),r=e.length;n.p(e);var i=dt(e,t,an(t),8),a=i.length;return tn(i,t),en(i,a-8,n.d()),en(i,a-4,r),i}function ln(e,t){var n=nn(e),r=e.length-n-8,i=rn(e);return(r<0||i>r*1032)&&W(6,`invalid gzip data`),le(e.subarray(n,-8),{i:2},t&&t.out||new w(i),t&&t.dictionary)}var un=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{un.decode(ot,{stream:!0})}catch{}var K=class extends Error{},dn=class{words;constructor(e){this.words=e}get length(){return this.words.length/2}};const er=new TextDecoder,tr=new TextEncoder,nr=e=>e[0]===31&&e[1]===139?ln(e):e,q=e=>new DataView(e.buffer,e.byteOffset,e.byteLength),rr=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&!ArrayBuffer.isView(e)&&!(e instanceof dn);function ir(e){let t=nr(e),n=q(t),r=0,i=()=>{let e=n.getUint16(r);if((r+=2+e)>t.length)throw Error(`cut short`);return er.decode(t.subarray(r-e,r))},a=()=>{let e=n.getInt32(r);if(r+=4,e<0)throw Error(`bad length`);return e},o=(e,s)=>{if(s>100)throw new K(`NBT nested too deeply`);switch(e){case 1:return n.getInt8(r++);case 2:return r+=2,n.getInt16(r-2);case 3:return r+=4,n.getInt32(r-4);case 4:return r+=8,Number(n.getBigInt64(r-8));case 5:return r+=4,n.getFloat32(r-4);case 6:return r+=8,n.getFloat64(r-8);case 7:{let e=a();if((r+=e)>t.length)throw Error(`cut short`);return t.subarray(r-e,r)}case 8:return i();case 9:{let e=n.getInt8(r++),t=a(),i=[];for(let n=0;n<t;n++)i.push(o(e,s+1));return i}case 10:{let e=Object.create(null);for(;;){let t=n.getInt8(r++);if(!t)return e;let a=i();e[a]=o(t,s+1)}}case 11:{let e=a();if(r+e*4>t.length)throw Error(`cut short`);let i=new Int32Array(e);for(let t=0;t<e;t++,r+=4)i[t]=n.getInt32(r);return i}case 12:{let e=a();if(r+e*8>t.length)throw Error(`cut short`);let i=new Uint32Array(e*2);for(let t=0;t<e;t++,r+=8)i[t*2]=n.getUint32(r+4),i[t*2+1]=n.getUint32(r);return new dn(i)}default:throw new K(`Unknown NBT tag ${e}`)}};if(t[r++]!==10)throw new K(`This is not a Minecraft schematic, or the file is damaged`);return i(),o(10,0)}var ar=class{kind;value;constructor(e,t){this.kind=e,this.value=t}};const or=e=>new ar(1,Number(e)),sr=e=>new ar(2,e),J=e=>new ar(3,e),t=e=>new ar(5,e),lr=(e,t)=>new ar(100+e,t),ur=(e=0,t=[])=>new ar(9,{kind:e,items:t});var dr=class{data=/* @__PURE__ */ new Uint8Array(4096);view=q(this.data);length=0;room(e){let t=this.length;if(t+e>this.data.length){let n=new Uint8Array(Math.max(this.data.length*2,t+e));n.set(this.data.subarray(0,t)),this.data=n,this.view=q(n)}return this.length+=e,t}u8(e){let t=this.room(1);return this.data[t]=e,this}i16(e){let t=this.room(2);return this.view.setInt16(t,e),this}i32(e){let t=this.room(4);return this.view.setInt32(t,e),this}f32(e){let t=this.room(4);return this.view.setFloat32(t,e),this}bytes(e){let t=this.room(e.length);return this.data.set(e,t),this}text(e){let t=tr.encode(e);return this.i16(t.length).bytes(t)}done(){return this.data.slice(0,this.length)}tag(e,t){return this.u8(typeof t==`string`?8:t instanceof Int32Array?11:t instanceof dn?12:t instanceof ar?t.kind%100:10).text(e),this.payload(t)}payload(e){if(typeof e==`string`)return this.text(e);if(e instanceof Int32Array){this.i32(e.length);for(let t of e)this.i32(t);return this}if(e instanceof dn){this.i32(e.length);for(let t=0;t<e.words.length;t+=2)this.i32(e.words[t+1]).i32(e.words[t]);return this}if(e instanceof ar){if(e.kind>=100)return this.bytes(e.value);if(e.kind===1)return this.u8(e.value);if(e.kind===2)return this.i16(e.value);if(e.kind===3)return this.i32(e.value);if(e.kind===5)return this.f32(e.value);let{kind:t,items:n}=e.value;this.u8(n.length?t:0).i32(n.length);for(let e of n)this.payload(e);return this}for(let[t,n]of Object.entries(e))this.tag(t,n);return this.u8(0)}};const ei=e=>new dr().payload(e).done(),ti=(e,t=``)=>new dr().u8(10).text(t).payload(e).done(),ni={1:1,2:2,3:4,4:8,5:4,6:8};function ri(e,t,n){let r=ni[t];if(r)return n+r;if(t===7)return n+4+e.getInt32(n);if(t===8)return n+2+e.getUint16(n);if(t===11)return n+4+4*e.getInt32(n);if(t===12)return n+4+8*e.getInt32(n);if(t===9){let t=e.getInt8(n),r=e.getInt32(n+1),i=ni[t];if(n+=5,i)return n+i*r;for(let i=0;i<r;i++)n=ri(e,t,n);return n}if(t===10)return ii(e,n)[1];throw Error(`Unknown NBT tag ${t}`)}function ii(e,t){let n=/* @__PURE__ */ new Map;for(;;){let r=e.getUint8(t),i=t;if(!r)return[n,t+1];let a=e.getUint16(t+1),o=er.decode(new Uint8Array(e.buffer,e.byteOffset+t+3,a)),s=t+3+a;t=ri(e,r,s),n.set(o,{kind:r,start:i,body:s,end:t})}}const ai=e=>3+e.getUint16(1);function oi(e,t){let n=e.getInt8(t),r=e.getInt32(t+1),i=[];t+=5;for(let a=0;a<r;a++)i.push(t),t=ri(e,n,t);return i}var si=class{data;changes=[];view;constructor(e){this.data=e,this.view=q(e)}at(...e){let t=ai(this.view);for(let n of e)t=ii(this.view,t)[0].get(n).body;return ii(this.view,t)}set(e,t){let[n,r]=this.at(...e);for(let[e,i]of Object.entries(t)){let t=new dr().tag(e,i).done(),a=n.get(e);this.changes.push(a?{start:a.start,end:a.end,bytes:t}:{start:r-1,end:r-1,bytes:t})}return this}result(){let e=new dr,t=0;for(let n of[...this.changes].sort((e,t)=>e.start-t.start||e.end-t.end))e.bytes(this.data.subarray(t,n.start)).bytes(n.bytes),t=n.end;return e.bytes(this.data.subarray(t)).done()}};const ci={0:1,2:3,3:1,4:2,6:4},li=Uint32Array.from({length:256},(e,t)=>{for(let e=0;e<8;e++)t=t&1?0xedb88320^t>>>1:t>>>1;return t>>>0});function ui(...e){let t=0xffffffff;for(let n of e)for(let e=0;e<n.length;e++)t=li[(t^n[e])&255]^t>>>8;return(t^0xffffffff)>>>0}const di=(e,t,n)=>{let r=e+t-n,i=Math.abs(r-e),a=Math.abs(r-t),o=Math.abs(r-n);return i<=a&&i<=o?e:a<=o?t:n};function ea(e){let t=q(e);if(t.getUint32(0)!==0x89504e47)throw Error(`not a PNG`);let n=0,r=0,i=8,a=6,o=!1,s=null,c=null,l=[];for(let u=8;u+8<=e.length;){let d=t.getUint32(u),f=String.fromCharCode(...e.subarray(u+4,u+8)),p=e.subarray(u+8,u+8+d);if(f===`IHDR`)n=t.getUint32(u+8),r=t.getUint32(u+12),i=p[8],a=p[9],o=p[12]===1;else if(f===`PLTE`)s=p;else if(f===`tRNS`)c=p;else if(f===`IDAT`)l.push(p);else if(f===`IEND`)break;u+=12+d}let u=ci[a];if(!n||!r||!u)throw Error(`damaged PNG`);let d=new Uint8Array(l.reduce((e,t)=>e+t.length,0));l.reduce((e,t)=>(d.set(t,e),e+t.length),0);let f=function(e,t){return le(e.subarray(sn(e,t),-4),{i:2},t,t)}(d),p=new b(n,r),m=u*i,h=Math.max(m>>3,1),g=(1<<Math.min(i,8))-1,_=o?[[0,0,8,8],[4,0,8,8],[0,4,4,8],[2,0,4,4],[0,2,2,4],[1,0,2,2],[0,1,1,2]]:[[0,0,1,1]],v=0;for(let[e,t,o,l]of _){let d=Math.ceil((n-e)/o),_=Math.ceil((r-t)/l),y=Math.ceil(d*m/8);if(d<=0||_<=0)continue;let b=new Uint8Array(y);for(let r=0;r<_;r++){let m=f[v++],_=f.slice(v,v+y);v+=y;for(let e=0;e<y;e++){let t=e>=h?_[e-h]:0,n=b[e],r=e>=h?b[e-h]:0;m===1?_[e]+=t:m===2?_[e]+=n:m===3?_[e]+=t+n>>1:m===4&&(_[e]+=di(t,n,r))}let x=e=>i===8?_[e]:i===16?_[e*2]:_[e*i>>3]>>8-i-(e*i&7)&g;for(let f=0;f<d;f++){let d=((t+r*l)*n+e+f*o)*4,m=f*u,h=p.data;if(a===3){let e=x(m);h[d]=s[e*3],h[d+1]=s[e*3+1],h[d+2]=s[e*3+2],h[d+3]=c&&e<c.length?c[e]:255}else if(a===0||a===4){let e=x(m);h[d]=h[d+1]=h[d+2]=i<8?Math.round(e*255/g):e,h[d+3]=a===4?x(m+1):c&&e===(i===16?c[0]:c[1])?0:255}else{let e=x(m),t=x(m+1),n=x(m+2),r=i===16?0:1;h[d]=e,h[d+1]=t,h[d+2]=n,h[d+3]=a===6?x(m+3):c&&e===c[r]&&t===c[2+r]&&n===c[4+r]?0:255}}b=_}}return p}function ta(e){let{w:t,h:n,data:r}=e,i=!e.transparent(),a=i?3:4,o=t*a,s=new Uint8Array((o+1)*n),c=new Uint8Array(o),l=new Uint8Array(o);for(let e=0;e<n;e++){for(let n=0,i=0,o=e*t*4;n<t;n++,o+=4)for(let e=0;e<a;e++)c[i++]=r[o+e];let n=e*(o+1);s[n]=4;for(let e=0;e<o;e++)s[n+1+e]=c[e]-di(e>=a?c[e-a]:0,l[e],e>=a?l[e-a]:0);l.set(c)}let u=/* @__PURE__ */ new Uint8Array(13),d=q(u);d.setUint32(0,t),d.setUint32(4,n),u[8]=8,u[9]=i?2:6;let f=[[`IHDR`,u],[`IDAT`,function(e,t){t||={};var n=ut();n.p(e);var r=dt(e,t,t.dictionary?6:2,4);return on(r,t),en(r,r.length-4,n.d()),r}(s,{level:6})],[`IEND`,/* @__PURE__ */ new Uint8Array]],p=new Uint8Array(8+f.reduce((e,[,t])=>e+12+t.length,0)),m=q(p);p.set([137,80,78,71,13,10,26,10]);let h=8;for(let[e,t]of f){let n=Uint8Array.from(e,e=>e.charCodeAt(0));m.setUint32(h,t.length),p.set(n,h+4),p.set(t,h+8),m.setUint32(h+8+t.length,ui(n,t)),h+=12+t.length}return p}var n={solid:/* @__PURE__ */ `acacia_planks.andesite.birch_planks.black_concrete.black_concrete_powder.black_stained_glass.black_terracotta.black_wool.blue_concrete.blue_concrete_powder.blue_stained_glass.blue_terracotta.blue_wool.bricks.brown_concrete.brown_concrete_powder.brown_mushroom_block.brown_stained_glass.brown_terracotta.brown_wool.chiseled_quartz_block.chiseled_red_sandstone.chiseled_sandstone.chiseled_stone_bricks.clay.coal_block.cobblestone.cracked_stone_bricks.cut_red_sandstone.cut_sandstone.cyan_concrete.cyan_concrete_powder.cyan_stained_glass.cyan_terracotta.cyan_wool.dark_oak_planks.dark_prismarine.diamond_block.diorite.emerald_block.end_stone.end_stone_bricks.glass.gold_block.granite.gravel.gray_concrete.gray_concrete_powder.gray_stained_glass.gray_terracotta.gray_wool.green_concrete.green_concrete_powder.green_stained_glass.green_terracotta.green_wool.ice.infested_chiseled_stone_bricks.infested_cracked_stone_bricks.infested_mossy_stone_bricks.infested_stone_bricks.iron_block.jungle_planks.lapis_block.light_blue_concrete.light_blue_concrete_powder.light_blue_stained_glass.light_blue_terracotta.light_blue_wool.light_gray_concrete.light_gray_concrete_powder.light_gray_stained_glass.light_gray_terracotta.light_gray_wool.lime_concrete.lime_concrete_powder.lime_stained_glass.lime_terracotta.lime_wool.magenta_concrete.magenta_concrete_powder.magenta_stained_glass.magenta_terracotta.magenta_wool.magma_block.mossy_cobblestone.mossy_stone_bricks.mushroom_stem.nether_bricks.nether_wart_block.netherrack.oak_planks.obsidian.orange_concrete.orange_concrete_powder.orange_stained_glass.orange_terracotta.orange_wool.packed_ice.pink_concrete.pink_concrete_powder.pink_stained_glass.pink_terracotta.pink_wool.polished_andesite.polished_diorite.polished_granite.prismarine.prismarine_bricks.purple_concrete.purple_concrete_powder.purple_stained_glass.purple_terracotta.purple_wool.purpur_block.quartz_block.red_concrete.red_concrete_powder.red_mushroom_block.red_nether_bricks.red_sand.red_sandstone.red_stained_glass.red_terracotta.red_wool.sand.sandstone.smooth_quartz.smooth_red_sandstone.smooth_sandstone.smooth_stone.snow_block.soul_sand.spruce_planks.stone.stone_bricks.terracotta.white_concrete.white_concrete_powder.white_stained_glass.white_terracotta.white_wool.yellow_concrete.yellow_concrete_powder.yellow_stained_glass.yellow_terracotta.yellow_wool`.split(`.`),ids:/*#__PURE__*/ JSON.parse(`{"0:0":"air","1:0":"stone","1:1":"granite","1:2":"polished_granite","1:3":"diorite","1:4":"polished_diorite","1:5":"andesite","1:6":"polished_andesite","2:0":"grass_block[snowy=false]","3:0":"dirt","3:1":"coarse_dirt","3:2":"podzol[snowy=false]","4:0":"cobblestone","5:0":"oak_planks","5:1":"spruce_planks","5:2":"birch_planks","5:3":"jungle_planks","5:4":"acacia_planks","5:5":"dark_oak_planks","6:0":"oak_sapling[stage=0]","6:1":"spruce_sapling[stage=0]","6:2":"birch_sapling[stage=0]","6:3":"jungle_sapling[stage=0]","6:4":"acacia_sapling[stage=0]","6:5":"dark_oak_sapling[stage=0]","6:8":"oak_sapling[stage=1]","6:9":"spruce_sapling[stage=1]","6:10":"birch_sapling[stage=1]","6:11":"jungle_sapling[stage=1]","6:12":"acacia_sapling[stage=1]","6:13":"dark_oak_sapling[stage=1]","7:0":"bedrock","8:0":"water[level=0]","8:1":"water[level=1]","8:2":"water[level=2]","8:3":"water[level=3]","8:4":"water[level=4]","8:5":"water[level=5]","8:6":"water[level=6]","8:7":"water[level=7]","8:8":"water[level=8]","8:9":"water[level=9]","8:10":"water[level=10]","8:11":"water[level=11]","8:12":"water[level=12]","8:13":"water[level=13]","8:14":"water[level=14]","8:15":"water[level=15]","9:0":"water[level=0]","9:1":"water[level=1]","9:2":"water[level=2]","9:3":"water[level=3]","9:4":"water[level=4]","9:5":"water[level=5]","9:6":"water[level=6]","9:7":"water[level=7]","9:8":"water[level=8]","9:9":"water[level=9]","9:10":"water[level=10]","9:11":"water[level=11]","9:12":"water[level=12]","9:13":"water[level=13]","9:14":"water[level=14]","9:15":"water[level=15]","10:0":"lava[level=0]","10:1":"lava[level=1]","10:2":"lava[level=2]","10:3":"lava[level=3]","10:4":"lava[level=4]","10:5":"lava[level=5]","10:6":"lava[level=6]","10:7":"lava[level=7]","10:8":"lava[level=8]","10:9":"lava[level=9]","10:10":"lava[level=10]","10:11":"lava[level=11]","10:12":"lava[level=12]","10:13":"lava[level=13]","10:14":"lava[level=14]","10:15":"lava[level=15]","11:0":"lava[level=0]","11:1":"lava[level=1]","11:2":"lava[level=2]","11:3":"lava[level=3]","11:4":"lava[level=4]","11:5":"lava[level=5]","11:6":"lava[level=6]","11:7":"lava[level=7]","11:8":"lava[level=8]","11:9":"lava[level=9]","11:10":"lava[level=10]","11:11":"lava[level=11]","11:12":"lava[level=12]","11:13":"lava[level=13]","11:14":"lava[level=14]","11:15":"lava[level=15]","12:0":"sand","12:1":"red_sand","13:0":"gravel","14:0":"gold_ore","15:0":"iron_ore","16:0":"coal_ore","17:0":"oak_log[axis=y]","17:1":"spruce_log[axis=y]","17:2":"birch_log[axis=y]","17:3":"jungle_log[axis=y]","17:4":"oak_log[axis=x]","17:5":"spruce_log[axis=x]","17:6":"birch_log[axis=x]","17:7":"jungle_log[axis=x]","17:8":"oak_log[axis=z]","17:9":"spruce_log[axis=z]","17:10":"birch_log[axis=z]","17:11":"jungle_log[axis=z]","17:12":"oak_wood","17:13":"spruce_wood","17:14":"birch_wood","17:15":"jungle_wood","18:0":"oak_leaves[persistent=false,distance=1]","18:1":"spruce_leaves[persistent=false,distance=1]","18:2":"birch_leaves[persistent=false,distance=1]","18:3":"jungle_leaves[persistent=false,distance=1]","18:4":"oak_leaves[persistent=true,distance=1]","18:5":"spruce_leaves[persistent=true,distance=1]","18:6":"birch_leaves[persistent=true,distance=1]","18:7":"jungle_leaves[persistent=true,distance=1]","18:8":"oak_leaves[persistent=false,distance=1]","18:9":"spruce_leaves[persistent=false,distance=1]","18:10":"birch_leaves[persistent=false,distance=1]","18:11":"jungle_leaves[persistent=false,distance=1]","18:12":"oak_leaves[persistent=true,distance=1]","18:13":"spruce_leaves[persistent=true,distance=1]","18:14":"birch_leaves[persistent=true,distance=1]","18:15":"jungle_leaves[persistent=true,distance=1]","19:0":"sponge","19:1":"wet_sponge","20:0":"glass","21:0":"lapis_ore","22:0":"lapis_block","23:0":"dispenser[triggered=false,facing=down]","23:1":"dispenser[triggered=false,facing=up]","23:2":"dispenser[triggered=false,facing=north]","23:3":"dispenser[triggered=false,facing=south]","23:4":"dispenser[triggered=false,facing=west]","23:5":"dispenser[triggered=false,facing=east]","23:8":"dispenser[triggered=true,facing=down]","23:9":"dispenser[triggered=true,facing=up]","23:10":"dispenser[triggered=true,facing=north]","23:11":"dispenser[triggered=true,facing=south]","23:12":"dispenser[triggered=true,facing=west]","23:13":"dispenser[triggered=true,facing=east]","24:0":"sandstone","24:1":"chiseled_sandstone","24:2":"cut_sandstone","25:0":"note_block","26:0":"red_bed[part=foot,facing=south,occupied=false]","26:1":"red_bed[part=foot,facing=west,occupied=false]","26:2":"red_bed[part=foot,facing=north,occupied=false]","26:3":"red_bed[part=foot,facing=east,occupied=false]","26:4":"red_bed[part=foot,facing=south,occupied=true]","26:5":"red_bed[part=foot,facing=west,occupied=true]","26:6":"red_bed[part=foot,facing=north,occupied=true]","26:7":"red_bed[part=foot,facing=east,occupied=true]","26:8":"red_bed[part=head,facing=south,occupied=false]","26:9":"red_bed[part=head,facing=west,occupied=false]","26:10":"red_bed[part=head,facing=north,occupied=false]","26:11":"red_bed[part=head,facing=east,occupied=false]","26:12":"red_bed[part=head,facing=south,occupied=true]","26:13":"red_bed[part=head,facing=west,occupied=true]","26:14":"red_bed[part=head,facing=north,occupied=true]","26:15":"red_bed[part=head,facing=east,occupied=true]","27:0":"powered_rail[shape=north_south,powered=false]","27:1":"powered_rail[shape=east_west,powered=false]","27:2":"powered_rail[shape=ascending_east,powered=false]","27:3":"powered_rail[shape=ascending_west,powered=false]","27:4":"powered_rail[shape=ascending_north,powered=false]","27:5":"powered_rail[shape=ascending_south,powered=false]","27:8":"powered_rail[shape=north_south,powered=true]","27:9":"powered_rail[shape=east_west,powered=true]","27:10":"powered_rail[shape=ascending_east,powered=true]","27:11":"powered_rail[shape=ascending_west,powered=true]","27:12":"powered_rail[shape=ascending_north,powered=true]","27:13":"powered_rail[shape=ascending_south,powered=true]","28:0":"detector_rail[shape=north_south,powered=false]","28:1":"detector_rail[shape=east_west,powered=false]","28:2":"detector_rail[shape=ascending_east,powered=false]","28:3":"detector_rail[shape=ascending_west,powered=false]","28:4":"detector_rail[shape=ascending_north,powered=false]","28:5":"detector_rail[shape=ascending_south,powered=false]","28:8":"detector_rail[shape=north_south,powered=true]","28:9":"detector_rail[shape=east_west,powered=true]","28:10":"detector_rail[shape=ascending_east,powered=true]","28:11":"detector_rail[shape=ascending_west,powered=true]","28:12":"detector_rail[shape=ascending_north,powered=true]","28:13":"detector_rail[shape=ascending_south,powered=true]","29:0":"sticky_piston[facing=down,extended=false]","29:1":"sticky_piston[facing=up,extended=false]","29:2":"sticky_piston[facing=north,extended=false]","29:3":"sticky_piston[facing=south,extended=false]","29:4":"sticky_piston[facing=west,extended=false]","29:5":"sticky_piston[facing=east,extended=false]","29:8":"sticky_piston[facing=down,extended=true]","29:9":"sticky_piston[facing=up,extended=true]","29:10":"sticky_piston[facing=north,extended=true]","29:11":"sticky_piston[facing=south,extended=true]","29:12":"sticky_piston[facing=west,extended=true]","29:13":"sticky_piston[facing=east,extended=true]","30:0":"cobweb","31:0":"dead_bush","31:1":"grass","31:2":"fern","32:0":"dead_bush","33:0":"piston[facing=down,extended=false]","33:1":"piston[facing=up,extended=false]","33:2":"piston[facing=north,extended=false]","33:3":"piston[facing=south,extended=false]","33:4":"piston[facing=west,extended=false]","33:5":"piston[facing=east,extended=false]","33:8":"piston[facing=down,extended=true]","33:9":"piston[facing=up,extended=true]","33:10":"piston[facing=north,extended=true]","33:11":"piston[facing=south,extended=true]","33:12":"piston[facing=west,extended=true]","33:13":"piston[facing=east,extended=true]","34:0":"piston_head[short=false,facing=down,type=normal]","34:1":"piston_head[short=false,facing=up,type=normal]","34:2":"piston_head[short=false,facing=north,type=normal]","34:3":"piston_head[short=false,facing=south,type=normal]","34:4":"piston_head[short=false,facing=west,type=normal]","34:5":"piston_head[short=false,facing=east,type=normal]","34:8":"piston_head[short=false,facing=down,type=sticky]","34:9":"piston_head[short=false,facing=up,type=sticky]","34:10":"piston_head[short=false,facing=north,type=sticky]","34:11":"piston_head[short=false,facing=south,type=sticky]","34:12":"piston_head[short=false,facing=west,type=sticky]","34:13":"piston_head[short=false,facing=east,type=sticky]","35:0":"white_wool","35:1":"orange_wool","35:2":"magenta_wool","35:3":"light_blue_wool","35:4":"yellow_wool","35:5":"lime_wool","35:6":"pink_wool","35:7":"gray_wool","35:8":"light_gray_wool","35:9":"cyan_wool","35:10":"purple_wool","35:11":"blue_wool","35:12":"brown_wool","35:13":"green_wool","35:14":"red_wool","35:15":"black_wool","36:0":"moving_piston[facing=down,type=normal]","36:1":"moving_piston[facing=up,type=normal]","36:2":"moving_piston[facing=north,type=normal]","36:3":"moving_piston[facing=south,type=normal]","36:4":"moving_piston[facing=west,type=normal]","36:5":"moving_piston[facing=east,type=normal]","36:8":"moving_piston[facing=down,type=sticky]","36:9":"moving_piston[facing=up,type=sticky]","36:10":"moving_piston[facing=north,type=sticky]","36:11":"moving_piston[facing=south,type=sticky]","36:12":"moving_piston[facing=west,type=sticky]","36:13":"moving_piston[facing=east,type=sticky]","37:0":"dandelion","38:0":"poppy","38:1":"blue_orchid","38:2":"allium","38:3":"azure_bluet","38:4":"red_tulip","38:5":"orange_tulip","38:6":"white_tulip","38:7":"pink_tulip","38:8":"oxeye_daisy","39:0":"brown_mushroom","40:0":"red_mushroom","41:0":"gold_block","42:0":"iron_block","43:0":"stone_slab[type=double]","43:1":"sandstone_slab[type=double]","43:2":"petrified_oak_slab[type=double]","43:3":"cobblestone_slab[type=double]","43:4":"brick_slab[type=double]","43:5":"stone_brick_slab[type=double]","43:6":"nether_brick_slab[type=double]","43:7":"quartz_slab[type=double]","43:8":"smooth_stone","43:9":"smooth_sandstone","43:10":"petrified_oak_slab[type=double]","43:11":"cobblestone_slab[type=double]","43:12":"brick_slab[type=double]","43:13":"stone_brick_slab[type=double]","43:14":"nether_brick_slab[type=double]","43:15":"smooth_quartz","44:0":"stone_slab[type=bottom]","44:1":"sandstone_slab[type=bottom]","44:2":"petrified_oak_slab[type=bottom]","44:3":"cobblestone_slab[type=bottom]","44:4":"brick_slab[type=bottom]","44:5":"stone_brick_slab[type=bottom]","44:6":"nether_brick_slab[type=bottom]","44:7":"quartz_slab[type=bottom]","44:8":"stone_slab[type=top]","44:9":"sandstone_slab[type=top]","44:10":"petrified_oak_slab[type=top]","44:11":"cobblestone_slab[type=top]","44:12":"brick_slab[type=top]","44:13":"stone_brick_slab[type=top]","44:14":"nether_brick_slab[type=top]","44:15":"quartz_slab[type=top]","45:0":"bricks","46:0":"tnt[unstable=false]","46:1":"tnt[unstable=true]","47:0":"bookshelf","48:0":"mossy_cobblestone","49:0":"obsidian","50:1":"wall_torch[facing=east]","50:2":"wall_torch[facing=west]","50:3":"wall_torch[facing=south]","50:4":"wall_torch[facing=north]","50:5":"torch","51:0":"fire[east=false,south=false,north=false,west=false,up=false,age=0]","51:1":"fire[east=false,south=false,north=false,west=false,up=false,age=1]","51:2":"fire[east=false,south=false,north=false,west=false,up=false,age=2]","51:3":"fire[east=false,south=false,north=false,west=false,up=false,age=3]","51:4":"fire[east=false,south=false,north=false,west=false,up=false,age=4]","51:5":"fire[east=false,south=false,north=false,west=false,up=false,age=5]","51:6":"fire[east=false,south=false,north=false,west=false,up=false,age=6]","51:7":"fire[east=false,south=false,north=false,west=false,up=false,age=7]","51:8":"fire[east=false,south=false,north=false,west=false,up=false,age=8]","51:9":"fire[east=false,south=false,north=false,west=false,up=false,age=9]","51:10":"fire[east=false,south=false,north=false,west=false,up=false,age=10]","51:11":"fire[east=false,south=false,north=false,west=false,up=false,age=11]","51:12":"fire[east=false,south=false,north=false,west=false,up=false,age=12]","51:13":"fire[east=false,south=false,north=false,west=false,up=false,age=13]","51:14":"fire[east=false,south=false,north=false,west=false,up=false,age=14]","51:15":"fire[east=false,south=false,north=false,west=false,up=false,age=15]","52:0":"spawner","53:0":"oak_stairs[half=bottom,shape=outer_right,facing=east]","53:1":"oak_stairs[half=bottom,shape=outer_right,facing=west]","53:2":"oak_stairs[half=bottom,shape=outer_right,facing=south]","53:3":"oak_stairs[half=bottom,shape=outer_right,facing=north]","53:4":"oak_stairs[half=top,shape=outer_right,facing=east]","53:5":"oak_stairs[half=top,shape=outer_right,facing=west]","53:6":"oak_stairs[half=top,shape=outer_right,facing=south]","53:7":"oak_stairs[half=top,shape=outer_right,facing=north]","54:2":"chest[facing=north,type=single]","54:3":"chest[facing=south,type=single]","54:4":"chest[facing=west,type=single]","54:5":"chest[facing=east,type=single]","55:0":"redstone_wire[east=none,south=none,north=none,west=none,power=0]","55:1":"redstone_wire[east=none,south=none,north=none,west=none,power=1]","55:2":"redstone_wire[east=none,south=none,north=none,west=none,power=2]","55:3":"redstone_wire[east=none,south=none,north=none,west=none,power=3]","55:4":"redstone_wire[east=none,south=none,north=none,west=none,power=4]","55:5":"redstone_wire[east=none,south=none,north=none,west=none,power=5]","55:6":"redstone_wire[east=none,south=none,north=none,west=none,power=6]","55:7":"redstone_wire[east=none,south=none,north=none,west=none,power=7]","55:8":"redstone_wire[east=none,south=none,north=none,west=none,power=8]","55:9":"redstone_wire[east=none,south=none,north=none,west=none,power=9]","55:10":"redstone_wire[east=none,south=none,north=none,west=none,power=10]","55:11":"redstone_wire[east=none,south=none,north=none,west=none,power=11]","55:12":"redstone_wire[east=none,south=none,north=none,west=none,power=12]","55:13":"redstone_wire[east=none,south=none,north=none,west=none,power=13]","55:14":"redstone_wire[east=none,south=none,north=none,west=none,power=14]","55:15":"redstone_wire[east=none,south=none,north=none,west=none,power=15]","56:0":"diamond_ore","57:0":"diamond_block","58:0":"crafting_table","59:0":"wheat[age=0]","59:1":"wheat[age=1]","59:2":"wheat[age=2]","59:3":"wheat[age=3]","59:4":"wheat[age=4]","59:5":"wheat[age=5]","59:6":"wheat[age=6]","59:7":"wheat[age=7]","60:0":"farmland[moisture=0]","60:1":"farmland[moisture=1]","60:2":"farmland[moisture=2]","60:3":"farmland[moisture=3]","60:4":"farmland[moisture=4]","60:5":"farmland[moisture=5]","60:6":"farmland[moisture=6]","60:7":"farmland[moisture=7]","61:2":"furnace[facing=north,lit=false]","61:3":"furnace[facing=south,lit=false]","61:4":"furnace[facing=west,lit=false]","61:5":"furnace[facing=east,lit=false]","62:2":"furnace[facing=north,lit=true]","62:3":"furnace[facing=south,lit=true]","62:4":"furnace[facing=west,lit=true]","62:5":"furnace[facing=east,lit=true]","63:0":"oak_sign[rotation=0]","63:1":"oak_sign[rotation=1]","63:2":"oak_sign[rotation=2]","63:3":"oak_sign[rotation=3]","63:4":"oak_sign[rotation=4]","63:5":"oak_sign[rotation=5]","63:6":"oak_sign[rotation=6]","63:7":"oak_sign[rotation=7]","63:8":"oak_sign[rotation=8]","63:9":"oak_sign[rotation=9]","63:10":"oak_sign[rotation=10]","63:11":"oak_sign[rotation=11]","63:12":"oak_sign[rotation=12]","63:13":"oak_sign[rotation=13]","63:14":"oak_sign[rotation=14]","63:15":"oak_sign[rotation=15]","64:0":"oak_door[hinge=right,half=lower,powered=false,facing=east,open=false]","64:1":"oak_door[hinge=right,half=lower,powered=false,facing=south,open=false]","64:2":"oak_door[hinge=right,half=lower,powered=false,facing=west,open=false]","64:3":"oak_door[hinge=right,half=lower,powered=false,facing=north,open=false]","64:4":"oak_door[hinge=right,half=lower,powered=false,facing=east,open=true]","64:5":"oak_door[hinge=right,half=lower,powered=false,facing=south,open=true]","64:6":"oak_door[hinge=right,half=lower,powered=false,facing=west,open=true]","64:7":"oak_door[hinge=right,half=lower,powered=false,facing=north,open=true]","64:8":"oak_door[hinge=left,half=upper,powered=false,facing=east,open=false]","64:9":"oak_door[hinge=right,half=upper,powered=false,facing=east,open=false]","64:10":"oak_door[hinge=left,half=upper,powered=true,facing=east,open=false]","64:11":"oak_door[hinge=right,half=upper,powered=true,facing=east,open=false]","65:2":"ladder[facing=north]","65:3":"ladder[facing=south]","65:4":"ladder[facing=west]","65:5":"ladder[facing=east]","66:0":"rail[shape=north_south]","66:1":"rail[shape=east_west]","66:2":"rail[shape=ascending_east]","66:3":"rail[shape=ascending_west]","66:4":"rail[shape=ascending_north]","66:5":"rail[shape=ascending_south]","66:6":"rail[shape=south_east]","66:7":"rail[shape=south_west]","66:8":"rail[shape=north_west]","66:9":"rail[shape=north_east]","67:0":"cobblestone_stairs[half=bottom,shape=straight,facing=east]","67:1":"cobblestone_stairs[half=bottom,shape=straight,facing=west]","67:2":"cobblestone_stairs[half=bottom,shape=straight,facing=south]","67:3":"cobblestone_stairs[half=bottom,shape=straight,facing=north]","67:4":"cobblestone_stairs[half=top,shape=straight,facing=east]","67:5":"cobblestone_stairs[half=top,shape=straight,facing=west]","67:6":"cobblestone_stairs[half=top,shape=straight,facing=south]","67:7":"cobblestone_stairs[half=top,shape=straight,facing=north]","68:2":"oak_wall_sign[facing=north]","68:3":"oak_wall_sign[facing=south]","68:4":"oak_wall_sign[facing=west]","68:5":"oak_wall_sign[facing=east]","69:0":"lever[powered=false,facing=north,face=ceiling]","69:1":"lever[powered=false,facing=east,face=wall]","69:2":"lever[powered=false,facing=west,face=wall]","69:3":"lever[powered=false,facing=south,face=wall]","69:4":"lever[powered=false,facing=north,face=wall]","69:5":"lever[powered=false,facing=east,face=floor]","69:6":"lever[powered=false,facing=north,face=floor]","69:7":"lever[powered=false,facing=east,face=ceiling]","69:8":"lever[powered=true,facing=north,face=ceiling]","69:9":"lever[powered=true,facing=east,face=wall]","69:10":"lever[powered=true,facing=west,face=wall]","69:11":"lever[powered=true,facing=south,face=wall]","69:12":"lever[powered=true,facing=north,face=wall]","69:13":"lever[powered=true,facing=east,face=floor]","69:14":"lever[powered=true,facing=north,face=floor]","69:15":"lever[powered=true,facing=east,face=ceiling]","70:0":"stone_pressure_plate[powered=false]","70:1":"stone_pressure_plate[powered=true]","71:0":"iron_door[hinge=right,half=lower,powered=false,facing=east,open=false]","71:1":"iron_door[hinge=right,half=lower,powered=false,facing=south,open=false]","71:2":"iron_door[hinge=right,half=lower,powered=false,facing=west,open=false]","71:3":"iron_door[hinge=right,half=lower,powered=false,facing=north,open=false]","71:4":"iron_door[hinge=right,half=lower,powered=false,facing=east,open=true]","71:5":"iron_door[hinge=right,half=lower,powered=false,facing=south,open=true]","71:6":"iron_door[hinge=right,half=lower,powered=false,facing=west,open=true]","71:7":"iron_door[hinge=right,half=lower,powered=false,facing=north,open=true]","71:8":"iron_door[hinge=left,half=upper,powered=false,facing=east,open=false]","71:9":"iron_door[hinge=right,half=upper,powered=false,facing=east,open=false]","71:10":"iron_door[hinge=left,half=upper,powered=true,facing=east,open=false]","71:11":"iron_door[hinge=right,half=upper,powered=true,facing=east,open=false]","72:0":"oak_pressure_plate[powered=false]","72:1":"oak_pressure_plate[powered=true]","73:0":"redstone_ore[lit=false]","74:0":"redstone_ore[lit=true]","75:1":"redstone_wall_torch[facing=east,lit=false]","75:2":"redstone_wall_torch[facing=west,lit=false]","75:3":"redstone_wall_torch[facing=south,lit=false]","75:4":"redstone_wall_torch[facing=north,lit=false]","75:5":"redstone_torch[lit=false]","76:1":"redstone_wall_torch[facing=east,lit=true]","76:2":"redstone_wall_torch[facing=west,lit=true]","76:3":"redstone_wall_torch[facing=south,lit=true]","76:4":"redstone_wall_torch[facing=north,lit=true]","76:5":"redstone_torch[lit=true]","77:0":"stone_button[powered=false,facing=east,face=ceiling]","77:1":"stone_button[powered=false,facing=east,face=wall]","77:2":"stone_button[powered=false,facing=west,face=wall]","77:3":"stone_button[powered=false,facing=south,face=wall]","77:4":"stone_button[powered=false,facing=north,face=wall]","77:5":"stone_button[powered=false,facing=east,face=floor]","77:8":"stone_button[powered=true,facing=south,face=ceiling]","77:9":"stone_button[powered=true,facing=east,face=wall]","77:10":"stone_button[powered=true,facing=west,face=wall]","77:11":"stone_button[powered=true,facing=south,face=wall]","77:12":"stone_button[powered=true,facing=north,face=wall]","77:13":"stone_button[powered=true,facing=south,face=floor]","78:0":"snow[layers=1]","78:1":"snow[layers=2]","78:2":"snow[layers=3]","78:3":"snow[layers=4]","78:4":"snow[layers=5]","78:5":"snow[layers=6]","78:6":"snow[layers=7]","78:7":"snow[layers=8]","79:0":"ice","80:0":"snow_block","81:0":"cactus[age=0]","81:1":"cactus[age=1]","81:2":"cactus[age=2]","81:3":"cactus[age=3]","81:4":"cactus[age=4]","81:5":"cactus[age=5]","81:6":"cactus[age=6]","81:7":"cactus[age=7]","81:8":"cactus[age=8]","81:9":"cactus[age=9]","81:10":"cactus[age=10]","81:11":"cactus[age=11]","81:12":"cactus[age=12]","81:13":"cactus[age=13]","81:14":"cactus[age=14]","81:15":"cactus[age=15]","82:0":"clay","83:0":"sugar_cane[age=0]","83:1":"sugar_cane[age=1]","83:2":"sugar_cane[age=2]","83:3":"sugar_cane[age=3]","83:4":"sugar_cane[age=4]","83:5":"sugar_cane[age=5]","83:6":"sugar_cane[age=6]","83:7":"sugar_cane[age=7]","83:8":"sugar_cane[age=8]","83:9":"sugar_cane[age=9]","83:10":"sugar_cane[age=10]","83:11":"sugar_cane[age=11]","83:12":"sugar_cane[age=12]","83:13":"sugar_cane[age=13]","83:14":"sugar_cane[age=14]","83:15":"sugar_cane[age=15]","84:0":"jukebox[has_record=false]","84:1":"jukebox[has_record=true]","85:0":"oak_fence[east=false,south=false,north=false,west=false]","86:0":"carved_pumpkin[facing=south]","86:1":"carved_pumpkin[facing=west]","86:2":"carved_pumpkin[facing=north]","86:3":"carved_pumpkin[facing=east]","87:0":"netherrack","88:0":"soul_sand","89:0":"glowstone","90:1":"nether_portal[axis=x]","90:2":"nether_portal[axis=z]","91:0":"jack_o_lantern[facing=south]","91:1":"jack_o_lantern[facing=west]","91:2":"jack_o_lantern[facing=north]","91:3":"jack_o_lantern[facing=east]","92:0":"cake[bites=0]","92:1":"cake[bites=1]","92:2":"cake[bites=2]","92:3":"cake[bites=3]","92:4":"cake[bites=4]","92:5":"cake[bites=5]","92:6":"cake[bites=6]","93:0":"repeater[delay=1,facing=south,locked=false,powered=false]","93:1":"repeater[delay=1,facing=west,locked=false,powered=false]","93:2":"repeater[delay=1,facing=north,locked=false,powered=false]","93:3":"repeater[delay=1,facing=east,locked=false,powered=false]","93:4":"repeater[delay=2,facing=south,locked=false,powered=false]","93:5":"repeater[delay=2,facing=west,locked=false,powered=false]","93:6":"repeater[delay=2,facing=north,locked=false,powered=false]","93:7":"repeater[delay=2,facing=east,locked=false,powered=false]","93:8":"repeater[delay=3,facing=south,locked=false,powered=false]","93:9":"repeater[delay=3,facing=west,locked=false,powered=false]","93:10":"repeater[delay=3,facing=north,locked=false,powered=false]","93:11":"repeater[delay=3,facing=east,locked=false,powered=false]","93:12":"repeater[delay=4,facing=south,locked=false,powered=false]","93:13":"repeater[delay=4,facing=west,locked=false,powered=false]","93:14":"repeater[delay=4,facing=north,locked=false,powered=false]","93:15":"repeater[delay=4,facing=east,locked=false,powered=false]","94:0":"repeater[delay=1,facing=south,locked=false,powered=true]","94:1":"repeater[delay=1,facing=west,locked=false,powered=true]","94:2":"repeater[delay=1,facing=north,locked=false,powered=true]","94:3":"repeater[delay=1,facing=east,locked=false,powered=true]","94:4":"repeater[delay=2,facing=south,locked=false,powered=true]","94:5":"repeater[delay=2,facing=west,locked=false,powered=true]","94:6":"repeater[delay=2,facing=north,locked=false,powered=true]","94:7":"repeater[delay=2,facing=east,locked=false,powered=true]","94:8":"repeater[delay=3,facing=south,locked=false,powered=true]","94:9":"repeater[delay=3,facing=west,locked=false,powered=true]","94:10":"repeater[delay=3,facing=north,locked=false,powered=true]","94:11":"repeater[delay=3,facing=east,locked=false,powered=true]","94:12":"repeater[delay=4,facing=south,locked=false,powered=true]","94:13":"repeater[delay=4,facing=west,locked=false,powered=true]","94:14":"repeater[delay=4,facing=north,locked=false,powered=true]","94:15":"repeater[delay=4,facing=east,locked=false,powered=true]","95:0":"white_stained_glass","95:1":"orange_stained_glass","95:2":"magenta_stained_glass","95:3":"light_blue_stained_glass","95:4":"yellow_stained_glass","95:5":"lime_stained_glass","95:6":"pink_stained_glass","95:7":"gray_stained_glass","95:8":"light_gray_stained_glass","95:9":"cyan_stained_glass","95:10":"purple_stained_glass","95:11":"blue_stained_glass","95:12":"brown_stained_glass","95:13":"green_stained_glass","95:14":"red_stained_glass","95:15":"black_stained_glass","96:0":"oak_trapdoor[half=bottom,facing=north,open=false,powered=false]","96:1":"oak_trapdoor[half=bottom,facing=south,open=false,powered=false]","96:2":"oak_trapdoor[half=bottom,facing=west,open=false,powered=false]","96:3":"oak_trapdoor[half=bottom,facing=east,open=false,powered=false]","96:4":"oak_trapdoor[half=bottom,facing=north,open=true,powered=true]","96:5":"oak_trapdoor[half=bottom,facing=south,open=true,powered=true]","96:6":"oak_trapdoor[half=bottom,facing=west,open=true,powered=true]","96:7":"oak_trapdoor[half=bottom,facing=east,open=true,powered=true]","96:8":"oak_trapdoor[half=top,facing=north,open=false,powered=false]","96:9":"oak_trapdoor[half=top,facing=south,open=false,powered=false]","96:10":"oak_trapdoor[half=top,facing=west,open=false,powered=false]","96:11":"oak_trapdoor[half=top,facing=east,open=false,powered=false]","96:12":"oak_trapdoor[half=top,facing=north,open=true,powered=true]","96:13":"oak_trapdoor[half=top,facing=south,open=true,powered=true]","96:14":"oak_trapdoor[half=top,facing=west,open=true,powered=true]","96:15":"oak_trapdoor[half=top,facing=east,open=true,powered=true]","97:0":"infested_stone","97:1":"infested_cobblestone","97:2":"infested_stone_bricks","97:3":"infested_mossy_stone_bricks","97:4":"infested_cracked_stone_bricks","97:5":"infested_chiseled_stone_bricks","98:0":"stone_bricks","98:1":"mossy_stone_bricks","98:2":"cracked_stone_bricks","98:3":"chiseled_stone_bricks","99:0":"brown_mushroom_block[north=false,east=false,south=false,west=false,up=false,down=false]","99:1":"brown_mushroom_block[north=true,east=false,south=false,west=true,up=true,down=false]","99:2":"brown_mushroom_block[north=true,east=false,south=false,west=false,up=true,down=false]","99:3":"brown_mushroom_block[north=true,east=true,south=false,west=false,up=true,down=false]","99:4":"brown_mushroom_block[north=false,east=false,south=false,west=true,up=true,down=false]","99:5":"brown_mushroom_block[north=false,east=false,south=false,west=false,up=true,down=false]","99:6":"brown_mushroom_block[north=false,east=true,south=false,west=false,up=true,down=false]","99:7":"brown_mushroom_block[north=false,east=false,south=true,west=true,up=true,down=false]","99:8":"brown_mushroom_block[north=false,east=false,south=true,west=false,up=true,down=false]","99:9":"brown_mushroom_block[north=false,east=true,south=true,west=false,up=true,down=false]","99:10":"mushroom_stem[north=true,east=true,south=true,west=true,up=false,down=false]","99:14":"brown_mushroom_block[north=true,east=true,south=true,west=true,up=true,down=true]","99:15":"mushroom_stem[north=true,east=true,south=true,west=true,up=true,down=true]","100:0":"red_mushroom_block[north=false,east=false,south=false,west=false,up=false,down=false]","100:1":"red_mushroom_block[north=true,east=false,south=false,west=true,up=true,down=false]","100:2":"red_mushroom_block[north=true,east=false,south=false,west=false,up=true,down=false]","100:3":"red_mushroom_block[north=true,east=true,south=false,west=false,up=true,down=false]","100:4":"red_mushroom_block[north=false,east=false,south=false,west=true,up=true,down=false]","100:5":"red_mushroom_block[north=false,east=false,south=false,west=false,up=true,down=false]","100:6":"red_mushroom_block[north=false,east=true,south=false,west=false,up=true,down=false]","100:7":"red_mushroom_block[north=false,east=false,south=true,west=true,up=true,down=false]","100:8":"red_mushroom_block[north=false,east=false,south=true,west=false,up=true,down=false]","100:9":"red_mushroom_block[north=false,east=true,south=true,west=false,up=true,down=false]","100:10":"mushroom_stem[north=true,east=true,south=true,west=true,up=false,down=false]","100:14":"red_mushroom_block[north=true,east=true,south=true,west=true,up=true,down=true]","100:15":"mushroom_stem[north=true,east=true,south=true,west=true,up=true,down=true]","101:0":"iron_bars[east=false,south=false,north=false,west=false]","102:0":"glass_pane[east=false,south=false,north=false,west=false]","103:0":"melon","104:0":"pumpkin_stem[age=0]","104:1":"pumpkin_stem[age=1]","104:2":"pumpkin_stem[age=2]","104:3":"pumpkin_stem[age=3]","104:4":"pumpkin_stem[age=4]","104:5":"pumpkin_stem[age=5]","104:6":"pumpkin_stem[age=6]","104:7":"pumpkin_stem[age=7]","105:0":"melon_stem[age=0]","105:1":"melon_stem[age=1]","105:2":"melon_stem[age=2]","105:3":"melon_stem[age=3]","105:4":"melon_stem[age=4]","105:5":"melon_stem[age=5]","105:6":"melon_stem[age=6]","105:7":"melon_stem[age=7]","106:0":"vine[east=false,south=false,north=false,west=false,up=false]","106:1":"vine[east=false,south=true,north=false,west=false,up=false]","106:2":"vine[east=false,south=false,north=false,west=true,up=false]","106:3":"vine[east=false,south=true,north=false,west=true,up=false]","106:4":"vine[east=false,south=false,north=true,west=false,up=false]","106:5":"vine[east=false,south=true,north=true,west=false,up=false]","106:6":"vine[east=false,south=false,north=true,west=true,up=false]","106:7":"vine[east=false,south=true,north=true,west=true,up=false]","106:8":"vine[east=true,south=false,north=false,west=false,up=false]","106:9":"vine[east=true,south=true,north=false,west=false,up=false]","106:10":"vine[east=true,south=false,north=false,west=true,up=false]","106:11":"vine[east=true,south=true,north=false,west=true,up=false]","106:12":"vine[east=true,south=false,north=true,west=false,up=false]","106:13":"vine[east=true,south=true,north=true,west=false,up=false]","106:14":"vine[east=true,south=false,north=true,west=true,up=false]","106:15":"vine[east=true,south=true,north=true,west=true,up=false]","107:0":"oak_fence_gate[in_wall=false,powered=false,facing=south,open=false]","107:1":"oak_fence_gate[in_wall=false,powered=false,facing=west,open=false]","107:2":"oak_fence_gate[in_wall=false,powered=false,facing=north,open=false]","107:3":"oak_fence_gate[in_wall=false,powered=false,facing=east,open=false]","107:4":"oak_fence_gate[in_wall=false,powered=false,facing=south,open=true]","107:5":"oak_fence_gate[in_wall=false,powered=false,facing=west,open=true]","107:6":"oak_fence_gate[in_wall=false,powered=false,facing=north,open=true]","107:7":"oak_fence_gate[in_wall=false,powered=false,facing=east,open=true]","107:8":"oak_fence_gate[in_wall=false,powered=true,facing=south,open=false]","107:9":"oak_fence_gate[in_wall=false,powered=true,facing=west,open=false]","107:10":"oak_fence_gate[in_wall=false,powered=true,facing=north,open=false]","107:11":"oak_fence_gate[in_wall=false,powered=true,facing=east,open=false]","107:12":"oak_fence_gate[in_wall=false,powered=true,facing=south,open=true]","107:13":"oak_fence_gate[in_wall=false,powered=true,facing=west,open=true]","107:14":"oak_fence_gate[in_wall=false,powered=true,facing=north,open=true]","107:15":"oak_fence_gate[in_wall=false,powered=true,facing=east,open=true]","108:0":"brick_stairs[half=bottom,shape=straight,facing=east]","108:1":"brick_stairs[half=bottom,shape=straight,facing=west]","108:2":"brick_stairs[half=bottom,shape=straight,facing=south]","108:3":"brick_stairs[half=bottom,shape=straight,facing=north]","108:4":"brick_stairs[half=top,shape=straight,facing=east]","108:5":"brick_stairs[half=top,shape=straight,facing=west]","108:6":"brick_stairs[half=top,shape=straight,facing=south]","108:7":"brick_stairs[half=top,shape=straight,facing=north]","109:0":"stone_brick_stairs[half=bottom,shape=straight,facing=east]","109:1":"stone_brick_stairs[half=bottom,shape=straight,facing=west]","109:2":"stone_brick_stairs[half=bottom,shape=straight,facing=south]","109:3":"stone_brick_stairs[half=bottom,shape=straight,facing=north]","109:4":"stone_brick_stairs[half=top,shape=straight,facing=east]","109:5":"stone_brick_stairs[half=top,shape=straight,facing=west]","109:6":"stone_brick_stairs[half=top,shape=straight,facing=south]","109:7":"stone_brick_stairs[half=top,shape=straight,facing=north]","110:0":"mycelium[snowy=false]","111:0":"lily_pad","112:0":"nether_bricks","113:0":"nether_brick_fence[east=false,south=false,north=false,west=false]","114:0":"nether_brick_stairs[half=bottom,shape=straight,facing=east]","114:1":"nether_brick_stairs[half=bottom,shape=straight,facing=west]","114:2":"nether_brick_stairs[half=bottom,shape=straight,facing=south]","114:3":"nether_brick_stairs[half=bottom,shape=straight,facing=north]","114:4":"nether_brick_stairs[half=top,shape=straight,facing=east]","114:5":"nether_brick_stairs[half=top,shape=straight,facing=west]","114:6":"nether_brick_stairs[half=top,shape=straight,facing=south]","114:7":"nether_brick_stairs[half=top,shape=straight,facing=north]","115:0":"nether_wart[age=0]","115:1":"nether_wart[age=1]","115:2":"nether_wart[age=2]","115:3":"nether_wart[age=3]","116:0":"enchanting_table","117:0":"brewing_stand[has_bottle_0=false,has_bottle_1=false,has_bottle_2=false]","117:1":"brewing_stand[has_bottle_0=true,has_bottle_1=false,has_bottle_2=false]","117:2":"brewing_stand[has_bottle_0=false,has_bottle_1=true,has_bottle_2=false]","117:3":"brewing_stand[has_bottle_0=true,has_bottle_1=true,has_bottle_2=false]","117:4":"brewing_stand[has_bottle_0=false,has_bottle_1=false,has_bottle_2=true]","117:5":"brewing_stand[has_bottle_0=true,has_bottle_1=false,has_bottle_2=true]","117:6":"brewing_stand[has_bottle_0=false,has_bottle_1=true,has_bottle_2=true]","117:7":"brewing_stand[has_bottle_0=true,has_bottle_1=true,has_bottle_2=true]","118:0":"cauldron[level=0]","118:1":"cauldron[level=1]","118:2":"cauldron[level=2]","118:3":"cauldron[level=3]","119:0":"end_portal","120:0":"end_portal_frame[eye=false,facing=south]","120:1":"end_portal_frame[eye=false,facing=west]","120:2":"end_portal_frame[eye=false,facing=north]","120:3":"end_portal_frame[eye=false,facing=east]","120:4":"end_portal_frame[eye=true,facing=south]","120:5":"end_portal_frame[eye=true,facing=west]","120:6":"end_portal_frame[eye=true,facing=north]","120:7":"end_portal_frame[eye=true,facing=east]","121:0":"end_stone","122:0":"dragon_egg","123:0":"redstone_lamp[lit=false]","124:0":"redstone_lamp[lit=true]","125:0":"oak_slab[type=double]","125:1":"spruce_slab[type=double]","125:2":"birch_slab[type=double]","125:3":"jungle_slab[type=double]","125:4":"acacia_slab[type=double]","125:5":"dark_oak_slab[type=double]","126:0":"oak_slab[type=bottom]","126:1":"spruce_slab[type=bottom]","126:2":"birch_slab[type=bottom]","126:3":"jungle_slab[type=bottom]","126:4":"acacia_slab[type=bottom]","126:5":"dark_oak_slab[type=bottom]","126:8":"oak_slab[type=top]","126:9":"spruce_slab[type=top]","126:10":"birch_slab[type=top]","126:11":"jungle_slab[type=top]","126:12":"acacia_slab[type=top]","126:13":"dark_oak_slab[type=top]","127:0":"cocoa[facing=south,age=0]","127:1":"cocoa[facing=west,age=0]","127:2":"cocoa[facing=north,age=0]","127:3":"cocoa[facing=east,age=0]","127:4":"cocoa[facing=south,age=1]","127:5":"cocoa[facing=west,age=1]","127:6":"cocoa[facing=north,age=1]","127:7":"cocoa[facing=east,age=1]","127:8":"cocoa[facing=south,age=2]","127:9":"cocoa[facing=west,age=2]","127:10":"cocoa[facing=north,age=2]","127:11":"cocoa[facing=east,age=2]","128:0":"sandstone_stairs[half=bottom,shape=straight,facing=east]","128:1":"sandstone_stairs[half=bottom,shape=straight,facing=west]","128:2":"sandstone_stairs[half=bottom,shape=straight,facing=south]","128:3":"sandstone_stairs[half=bottom,shape=straight,facing=north]","128:4":"sandstone_stairs[half=top,shape=straight,facing=east]","128:5":"sandstone_stairs[half=top,shape=straight,facing=west]","128:6":"sandstone_stairs[half=top,shape=straight,facing=south]","128:7":"sandstone_stairs[half=top,shape=straight,facing=north]","129:0":"emerald_ore","130:2":"ender_chest[facing=north]","130:3":"ender_chest[facing=south]","130:4":"ender_chest[facing=west]","130:5":"ender_chest[facing=east]","131:0":"tripwire_hook[powered=false,attached=false,facing=south]","131:1":"tripwire_hook[powered=false,attached=false,facing=west]","131:2":"tripwire_hook[powered=false,attached=false,facing=north]","131:3":"tripwire_hook[powered=false,attached=false,facing=east]","131:4":"tripwire_hook[powered=false,attached=true,facing=south]","131:5":"tripwire_hook[powered=false,attached=true,facing=west]","131:6":"tripwire_hook[powered=false,attached=true,facing=north]","131:7":"tripwire_hook[powered=false,attached=true,facing=east]","131:8":"tripwire_hook[powered=true,attached=false,facing=south]","131:9":"tripwire_hook[powered=true,attached=false,facing=west]","131:10":"tripwire_hook[powered=true,attached=false,facing=north]","131:11":"tripwire_hook[powered=true,attached=false,facing=east]","131:12":"tripwire_hook[powered=true,attached=true,facing=south]","131:13":"tripwire_hook[powered=true,attached=true,facing=west]","131:14":"tripwire_hook[powered=true,attached=true,facing=north]","131:15":"tripwire_hook[powered=true,attached=true,facing=east]","132:0":"tripwire[disarmed=false,east=false,powered=false,south=false,north=false,west=false,attached=false]","132:1":"tripwire[disarmed=false,east=false,powered=true,south=false,north=false,west=false,attached=false]","132:4":"tripwire[disarmed=false,east=false,powered=false,south=false,north=false,west=false,attached=true]","132:5":"tripwire[disarmed=false,east=false,powered=true,south=false,north=false,west=false,attached=true]","132:8":"tripwire[disarmed=true,east=false,powered=false,south=false,north=false,west=false,attached=false]","132:9":"tripwire[disarmed=true,east=false,powered=true,south=false,north=false,west=false,attached=false]","132:12":"tripwire[disarmed=true,east=false,powered=false,south=false,north=false,west=false,attached=true]","132:13":"tripwire[disarmed=true,east=false,powered=true,south=false,north=false,west=false,attached=true]","133:0":"emerald_block","134:0":"spruce_stairs[half=bottom,shape=straight,facing=east]","134:1":"spruce_stairs[half=bottom,shape=straight,facing=west]","134:2":"spruce_stairs[half=bottom,shape=straight,facing=south]","134:3":"spruce_stairs[half=bottom,shape=straight,facing=north]","134:4":"spruce_stairs[half=top,shape=straight,facing=east]","134:5":"spruce_stairs[half=top,shape=straight,facing=west]","134:6":"spruce_stairs[half=top,shape=straight,facing=south]","134:7":"spruce_stairs[half=top,shape=straight,facing=north]","135:0":"birch_stairs[half=bottom,shape=straight,facing=east]","135:1":"birch_stairs[half=bottom,shape=straight,facing=west]","135:2":"birch_stairs[half=bottom,shape=straight,facing=south]","135:3":"birch_stairs[half=bottom,shape=straight,facing=north]","135:4":"birch_stairs[half=top,shape=straight,facing=east]","135:5":"birch_stairs[half=top,shape=straight,facing=west]","135:6":"birch_stairs[half=top,shape=straight,facing=south]","135:7":"birch_stairs[half=top,shape=straight,facing=north]","136:0":"jungle_stairs[half=bottom,shape=straight,facing=east]","136:1":"jungle_stairs[half=bottom,shape=straight,facing=west]","136:2":"jungle_stairs[half=bottom,shape=straight,facing=south]","136:3":"jungle_stairs[half=bottom,shape=straight,facing=north]","136:4":"jungle_stairs[half=top,shape=straight,facing=east]","136:5":"jungle_stairs[half=top,shape=straight,facing=west]","136:6":"jungle_stairs[half=top,shape=straight,facing=south]","136:7":"jungle_stairs[half=top,shape=straight,facing=north]","137:0":"command_block[conditional=false,facing=down]","137:1":"command_block[conditional=false,facing=up]","137:2":"command_block[conditional=false,facing=north]","137:3":"command_block[conditional=false,facing=south]","137:4":"command_block[conditional=false,facing=west]","137:5":"command_block[conditional=false,facing=east]","137:8":"command_block[conditional=true,facing=down]","137:9":"command_block[conditional=true,facing=up]","137:10":"command_block[conditional=true,facing=north]","137:11":"command_block[conditional=true,facing=south]","137:12":"command_block[conditional=true,facing=west]","137:13":"command_block[conditional=true,facing=east]","138:0":"beacon","139:0":"cobblestone_wall[east=false,south=false,north=false,west=false,up=false]","139:1":"mossy_cobblestone_wall[east=false,south=false,north=false,west=false,up=false]","140:0":"flower_pot","140:1":"potted_poppy","140:2":"potted_dandelion","140:3":"potted_oak_sapling","140:4":"potted_spruce_sapling","140:5":"potted_birch_sapling","140:6":"potted_jungle_sapling","140:7":"potted_red_mushroom","140:8":"potted_brown_mushroom","140:9":"potted_cactus","140:10":"potted_dead_bush","140:11":"potted_fern","140:12":"potted_acacia_sapling","140:13":"potted_dark_oak_sapling","140:14":"potted_blue_orchid","140:15":"potted_allium","141:0":"carrots[age=0]","141:1":"carrots[age=1]","141:2":"carrots[age=2]","141:3":"carrots[age=3]","141:4":"carrots[age=4]","141:5":"carrots[age=5]","141:6":"carrots[age=6]","141:7":"carrots[age=7]","142:0":"potatoes[age=0]","142:1":"potatoes[age=1]","142:2":"potatoes[age=2]","142:3":"potatoes[age=3]","142:4":"potatoes[age=4]","142:5":"potatoes[age=5]","142:6":"potatoes[age=6]","142:7":"potatoes[age=7]","143:0":"oak_button[powered=false,facing=east,face=ceiling]","143:1":"oak_button[powered=false,facing=east,face=wall]","143:2":"oak_button[powered=false,facing=west,face=wall]","143:3":"oak_button[powered=false,facing=south,face=wall]","143:4":"oak_button[powered=false,facing=north,face=wall]","143:5":"oak_button[powered=false,facing=east,face=floor]","143:8":"oak_button[powered=true,facing=south,face=ceiling]","143:9":"oak_button[powered=true,facing=east,face=wall]","143:10":"oak_button[powered=true,facing=west,face=wall]","143:11":"oak_button[powered=true,facing=south,face=wall]","143:12":"oak_button[powered=true,facing=north,face=wall]","143:13":"oak_button[powered=true,facing=south,face=floor]","144:0":"skeleton_skull[rotation=0]","144:1":"skeleton_skull[rotation=4]","144:2":"skeleton_wall_skull[facing=north]","144:3":"skeleton_wall_skull[facing=south]","144:4":"skeleton_wall_skull[facing=west]","144:5":"skeleton_wall_skull[facing=east]","144:8":"skeleton_skull[rotation=8]","144:9":"skeleton_skull[rotation=12]","144:10":"skeleton_wall_skull[facing=north]","144:11":"skeleton_wall_skull[facing=south]","144:12":"skeleton_wall_skull[facing=west]","144:13":"skeleton_wall_skull[facing=east]","145:0":"anvil[facing=south]","145:1":"anvil[facing=west]","145:2":"anvil[facing=north]","145:3":"anvil[facing=east]","145:4":"chipped_anvil[facing=south]","145:5":"chipped_anvil[facing=west]","145:6":"chipped_anvil[facing=north]","145:7":"chipped_anvil[facing=east]","145:8":"damaged_anvil[facing=south]","145:9":"damaged_anvil[facing=west]","145:10":"damaged_anvil[facing=north]","145:11":"damaged_anvil[facing=east]","146:2":"trapped_chest[facing=north,type=single]","146:3":"trapped_chest[facing=south,type=single]","146:4":"trapped_chest[facing=west,type=single]","146:5":"trapped_chest[facing=east,type=single]","147:0":"light_weighted_pressure_plate[power=0]","147:1":"light_weighted_pressure_plate[power=1]","147:2":"light_weighted_pressure_plate[power=2]","147:3":"light_weighted_pressure_plate[power=3]","147:4":"light_weighted_pressure_plate[power=4]","147:5":"light_weighted_pressure_plate[power=5]","147:6":"light_weighted_pressure_plate[power=6]","147:7":"light_weighted_pressure_plate[power=7]","147:8":"light_weighted_pressure_plate[power=8]","147:9":"light_weighted_pressure_plate[power=9]","147:10":"light_weighted_pressure_plate[power=10]","147:11":"light_weighted_pressure_plate[power=11]","147:12":"light_weighted_pressure_plate[power=12]","147:13":"light_weighted_pressure_plate[power=13]","147:14":"light_weighted_pressure_plate[power=14]","147:15":"light_weighted_pressure_plate[power=15]","148:0":"heavy_weighted_pressure_plate[power=0]","148:1":"heavy_weighted_pressure_plate[power=1]","148:2":"heavy_weighted_pressure_plate[power=2]","148:3":"heavy_weighted_pressure_plate[power=3]","148:4":"heavy_weighted_pressure_plate[power=4]","148:5":"heavy_weighted_pressure_plate[power=5]","148:6":"heavy_weighted_pressure_plate[power=6]","148:7":"heavy_weighted_pressure_plate[power=7]","148:8":"heavy_weighted_pressure_plate[power=8]","148:9":"heavy_weighted_pressure_plate[power=9]","148:10":"heavy_weighted_pressure_plate[power=10]","148:11":"heavy_weighted_pressure_plate[power=11]","148:12":"heavy_weighted_pressure_plate[power=12]","148:13":"heavy_weighted_pressure_plate[power=13]","148:14":"heavy_weighted_pressure_plate[power=14]","148:15":"heavy_weighted_pressure_plate[power=15]","149:0":"comparator[mode=compare,powered=false,facing=south]","149:1":"comparator[mode=compare,powered=false,facing=west]","149:2":"comparator[mode=compare,powered=false,facing=north]","149:3":"comparator[mode=compare,powered=false,facing=east]","149:4":"comparator[mode=subtract,powered=false,facing=south]","149:5":"comparator[mode=subtract,powered=false,facing=west]","149:6":"comparator[mode=subtract,powered=false,facing=north]","149:7":"comparator[mode=subtract,powered=false,facing=east]","149:8":"comparator[mode=compare,powered=false,facing=south]","149:9":"comparator[mode=compare,powered=false,facing=west]","149:10":"comparator[mode=compare,powered=false,facing=north]","149:11":"comparator[mode=compare,powered=false,facing=east]","149:12":"comparator[mode=subtract,powered=false,facing=south]","149:13":"comparator[mode=subtract,powered=false,facing=west]","149:14":"comparator[mode=subtract,powered=false,facing=north]","149:15":"comparator[mode=subtract,powered=false,facing=east]","150:0":"comparator[mode=compare,powered=true,facing=south]","150:1":"comparator[mode=compare,powered=true,facing=west]","150:2":"comparator[mode=compare,powered=true,facing=north]","150:3":"comparator[mode=compare,powered=true,facing=east]","150:4":"comparator[mode=subtract,powered=true,facing=south]","150:5":"comparator[mode=subtract,powered=true,facing=west]","150:6":"comparator[mode=subtract,powered=true,facing=north]","150:7":"comparator[mode=subtract,powered=true,facing=east]","150:8":"comparator[mode=compare,powered=true,facing=south]","150:9":"comparator[mode=compare,powered=true,facing=west]","150:10":"comparator[mode=compare,powered=true,facing=north]","150:11":"comparator[mode=compare,powered=true,facing=east]","150:12":"comparator[mode=subtract,powered=true,facing=south]","150:13":"comparator[mode=subtract,powered=true,facing=west]","150:14":"comparator[mode=subtract,powered=true,facing=north]","150:15":"comparator[mode=subtract,powered=true,facing=east]","151:0":"daylight_detector[inverted=false,power=0]","151:1":"daylight_detector[inverted=false,power=1]","151:2":"daylight_detector[inverted=false,power=2]","151:3":"daylight_detector[inverted=false,power=3]","151:4":"daylight_detector[inverted=false,power=4]","151:5":"daylight_detector[inverted=false,power=5]","151:6":"daylight_detector[inverted=false,power=6]","151:7":"daylight_detector[inverted=false,power=7]","151:8":"daylight_detector[inverted=false,power=8]","151:9":"daylight_detector[inverted=false,power=9]","151:10":"daylight_detector[inverted=false,power=10]","151:11":"daylight_detector[inverted=false,power=11]","151:12":"daylight_detector[inverted=false,power=12]","151:13":"daylight_detector[inverted=false,power=13]","151:14":"daylight_detector[inverted=false,power=14]","151:15":"daylight_detector[inverted=false,power=15]","152:0":"redstone_block","153:0":"nether_quartz_ore","154:0":"hopper[facing=down,enabled=true]","154:2":"hopper[facing=north,enabled=true]","154:3":"hopper[facing=south,enabled=true]","154:4":"hopper[facing=west,enabled=true]","154:5":"hopper[facing=east,enabled=true]","154:8":"hopper[facing=down,enabled=false]","154:10":"hopper[facing=north,enabled=false]","154:11":"hopper[facing=south,enabled=false]","154:12":"hopper[facing=west,enabled=false]","154:13":"hopper[facing=east,enabled=false]","155:0":"quartz_block","155:1":"chiseled_quartz_block","155:2":"quartz_pillar[axis=y]","155:3":"quartz_pillar[axis=x]","155:4":"quartz_pillar[axis=z]","155:6":"quartz_pillar[axis=x]","155:10":"quartz_pillar[axis=z]","156:0":"quartz_stairs[half=bottom,shape=straight,facing=east]","156:1":"quartz_stairs[half=bottom,shape=straight,facing=west]","156:2":"quartz_stairs[half=bottom,shape=straight,facing=south]","156:3":"quartz_stairs[half=bottom,shape=straight,facing=north]","156:4":"quartz_stairs[half=top,shape=straight,facing=east]","156:5":"quartz_stairs[half=top,shape=straight,facing=west]","156:6":"quartz_stairs[half=top,shape=straight,facing=south]","156:7":"quartz_stairs[half=top,shape=straight,facing=north]","157:0":"activator_rail[shape=north_south,powered=false]","157:1":"activator_rail[shape=east_west,powered=false]","157:2":"activator_rail[shape=ascending_east,powered=false]","157:3":"activator_rail[shape=ascending_west,powered=false]","157:4":"activator_rail[shape=ascending_north,powered=false]","157:5":"activator_rail[shape=ascending_south,powered=false]","157:8":"activator_rail[shape=north_south,powered=true]","157:9":"activator_rail[shape=east_west,powered=true]","157:10":"activator_rail[shape=ascending_east,powered=true]","157:11":"activator_rail[shape=ascending_west,powered=true]","157:12":"activator_rail[shape=ascending_north,powered=true]","157:13":"activator_rail[shape=ascending_south,powered=true]","158:0":"dropper[triggered=false,facing=down]","158:1":"dropper[triggered=false,facing=up]","158:2":"dropper[triggered=false,facing=north]","158:3":"dropper[triggered=false,facing=south]","158:4":"dropper[triggered=false,facing=west]","158:5":"dropper[triggered=false,facing=east]","158:8":"dropper[triggered=true,facing=down]","158:9":"dropper[triggered=true,facing=up]","158:10":"dropper[triggered=true,facing=north]","158:11":"dropper[triggered=true,facing=south]","158:12":"dropper[triggered=true,facing=west]","158:13":"dropper[triggered=true,facing=east]","159:0":"white_terracotta","159:1":"orange_terracotta","159:2":"magenta_terracotta","159:3":"light_blue_terracotta","159:4":"yellow_terracotta","159:5":"lime_terracotta","159:6":"pink_terracotta","159:7":"gray_terracotta","159:8":"light_gray_terracotta","159:9":"cyan_terracotta","159:10":"purple_terracotta","159:11":"blue_terracotta","159:12":"brown_terracotta","159:13":"green_terracotta","159:14":"red_terracotta","159:15":"black_terracotta","160:0":"white_stained_glass_pane[east=false,south=false,north=false,west=false]","160:1":"orange_stained_glass_pane[east=false,south=false,north=false,west=false]","160:2":"magenta_stained_glass_pane[east=false,south=false,north=false,west=false]","160:3":"light_blue_stained_glass_pane[east=false,south=false,north=false,west=false]","160:4":"yellow_stained_glass_pane[east=false,south=false,north=false,west=false]","160:5":"lime_stained_glass_pane[east=false,south=false,north=false,west=false]","160:6":"pink_stained_glass_pane[east=false,south=false,north=false,west=false]","160:7":"gray_stained_glass_pane[east=false,south=false,north=false,west=false]","160:8":"light_gray_stained_glass_pane[east=false,south=false,north=false,west=false]","160:9":"cyan_stained_glass_pane[east=false,south=false,north=false,west=false]","160:10":"purple_stained_glass_pane[east=false,south=false,north=false,west=false]","160:11":"blue_stained_glass_pane[east=false,south=false,north=false,west=false]","160:12":"brown_stained_glass_pane[east=false,south=false,north=false,west=false]","160:13":"green_stained_glass_pane[east=false,south=false,north=false,west=false]","160:14":"red_stained_glass_pane[east=false,south=false,north=false,west=false]","160:15":"black_stained_glass_pane[east=false,south=false,north=false,west=false]","161:0":"acacia_leaves[persistent=false,distance=1]","161:1":"dark_oak_leaves[persistent=false,distance=1]","161:4":"acacia_leaves[persistent=true,distance=1]","161:5":"dark_oak_leaves[persistent=true,distance=1]","161:8":"acacia_leaves[persistent=false,distance=1]","161:9":"dark_oak_leaves[persistent=false,distance=1]","161:12":"acacia_leaves[persistent=true,distance=1]","161:13":"dark_oak_leaves[persistent=true,distance=1]","162:0":"acacia_log[axis=y]","162:1":"dark_oak_log[axis=y]","162:4":"acacia_log[axis=x]","162:5":"dark_oak_log[axis=x]","162:8":"acacia_log[axis=z]","162:9":"dark_oak_log[axis=z]","162:12":"acacia_wood","162:13":"dark_oak_wood","163:0":"acacia_stairs[half=bottom,shape=straight,facing=east]","163:1":"acacia_stairs[half=bottom,shape=straight,facing=west]","163:2":"acacia_stairs[half=bottom,shape=straight,facing=south]","163:3":"acacia_stairs[half=bottom,shape=straight,facing=north]","163:4":"acacia_stairs[half=top,shape=straight,facing=east]","163:5":"acacia_stairs[half=top,shape=straight,facing=west]","163:6":"acacia_stairs[half=top,shape=straight,facing=south]","163:7":"acacia_stairs[half=top,shape=straight,facing=north]","164:0":"dark_oak_stairs[half=bottom,shape=straight,facing=east]","164:1":"dark_oak_stairs[half=bottom,shape=straight,facing=west]","164:2":"dark_oak_stairs[half=bottom,shape=straight,facing=south]","164:3":"dark_oak_stairs[half=bottom,shape=straight,facing=north]","164:4":"dark_oak_stairs[half=top,shape=straight,facing=east]","164:5":"dark_oak_stairs[half=top,shape=straight,facing=west]","164:6":"dark_oak_stairs[half=top,shape=straight,facing=south]","164:7":"dark_oak_stairs[half=top,shape=straight,facing=north]","165:0":"slime_block","166:0":"barrier","167:0":"iron_trapdoor[half=bottom,facing=north,open=false]","167:1":"iron_trapdoor[half=bottom,facing=south,open=false]","167:2":"iron_trapdoor[half=bottom,facing=west,open=false]","167:3":"iron_trapdoor[half=bottom,facing=east,open=false]","167:4":"iron_trapdoor[half=bottom,facing=north,open=true]","167:5":"iron_trapdoor[half=bottom,facing=south,open=true]","167:6":"iron_trapdoor[half=bottom,facing=west,open=true]","167:7":"iron_trapdoor[half=bottom,facing=east,open=true]","167:8":"iron_trapdoor[half=top,facing=north,open=false]","167:9":"iron_trapdoor[half=top,facing=south,open=false]","167:10":"iron_trapdoor[half=top,facing=west,open=false]","167:11":"iron_trapdoor[half=top,facing=east,open=false]","167:12":"iron_trapdoor[half=top,facing=north,open=true]","167:13":"iron_trapdoor[half=top,facing=south,open=true]","167:14":"iron_trapdoor[half=top,facing=west,open=true]","167:15":"iron_trapdoor[half=top,facing=east,open=true]","168:0":"prismarine","168:1":"prismarine_bricks","168:2":"dark_prismarine","169:0":"sea_lantern","170:0":"hay_block[axis=y]","170:4":"hay_block[axis=x]","170:8":"hay_block[axis=z]","171:0":"white_carpet","171:1":"orange_carpet","171:2":"magenta_carpet","171:3":"light_blue_carpet","171:4":"yellow_carpet","171:5":"lime_carpet","171:6":"pink_carpet","171:7":"gray_carpet","171:8":"light_gray_carpet","171:9":"cyan_carpet","171:10":"purple_carpet","171:11":"blue_carpet","171:12":"brown_carpet","171:13":"green_carpet","171:14":"red_carpet","171:15":"black_carpet","172:0":"terracotta","173:0":"coal_block","174:0":"packed_ice","175:0":"sunflower[half=lower]","175:1":"lilac[half=lower]","175:2":"tall_grass[half=lower]","175:3":"large_fern[half=lower]","175:4":"rose_bush[half=lower]","175:5":"peony[half=lower]","175:8":"sunflower[half=upper]","175:9":"lilac[half=upper]","175:10":"tall_grass[half=upper]","175:11":"large_fern[half=upper]","175:12":"rose_bush[half=upper]","175:13":"peony[half=upper]","176:0":"white_banner[rotation=0]","176:1":"white_banner[rotation=1]","176:2":"white_banner[rotation=2]","176:3":"white_banner[rotation=3]","176:4":"white_banner[rotation=4]","176:5":"white_banner[rotation=5]","176:6":"white_banner[rotation=6]","176:7":"white_banner[rotation=7]","176:8":"white_banner[rotation=8]","176:9":"white_banner[rotation=9]","176:10":"white_banner[rotation=10]","176:11":"white_banner[rotation=11]","176:12":"white_banner[rotation=12]","176:13":"white_banner[rotation=13]","176:14":"white_banner[rotation=14]","176:15":"white_banner[rotation=15]","177:2":"white_wall_banner[facing=north]","177:3":"white_wall_banner[facing=south]","177:4":"white_wall_banner[facing=west]","177:5":"white_wall_banner[facing=east]","178:0":"daylight_detector[inverted=true,power=0]","178:1":"daylight_detector[inverted=true,power=1]","178:2":"daylight_detector[inverted=true,power=2]","178:3":"daylight_detector[inverted=true,power=3]","178:4":"daylight_detector[inverted=true,power=4]","178:5":"daylight_detector[inverted=true,power=5]","178:6":"daylight_detector[inverted=true,power=6]","178:7":"daylight_detector[inverted=true,power=7]","178:8":"daylight_detector[inverted=true,power=8]","178:9":"daylight_detector[inverted=true,power=9]","178:10":"daylight_detector[inverted=true,power=10]","178:11":"daylight_detector[inverted=true,power=11]","178:12":"daylight_detector[inverted=true,power=12]","178:13":"daylight_detector[inverted=true,power=13]","178:14":"daylight_detector[inverted=true,power=14]","178:15":"daylight_detector[inverted=true,power=15]","179:0":"red_sandstone","179:1":"chiseled_red_sandstone","179:2":"cut_red_sandstone","180:0":"red_sandstone_stairs[half=bottom,shape=straight,facing=east]","180:1":"red_sandstone_stairs[half=bottom,shape=straight,facing=west]","180:2":"red_sandstone_stairs[half=bottom,shape=straight,facing=south]","180:3":"red_sandstone_stairs[half=bottom,shape=straight,facing=north]","180:4":"red_sandstone_stairs[half=top,shape=straight,facing=east]","180:5":"red_sandstone_stairs[half=top,shape=straight,facing=west]","180:6":"red_sandstone_stairs[half=top,shape=straight,facing=south]","180:7":"red_sandstone_stairs[half=top,shape=straight,facing=north]","181:0":"red_sandstone_slab[type=double]","181:8":"smooth_red_sandstone","182:0":"red_sandstone_slab[type=bottom]","182:8":"red_sandstone_slab[type=top]","183:0":"spruce_fence_gate[in_wall=false,powered=false,facing=south,open=false]","183:1":"spruce_fence_gate[in_wall=false,powered=false,facing=west,open=false]","183:2":"spruce_fence_gate[in_wall=false,powered=false,facing=north,open=false]","183:3":"spruce_fence_gate[in_wall=false,powered=false,facing=east,open=false]","183:4":"spruce_fence_gate[in_wall=false,powered=false,facing=south,open=true]","183:5":"spruce_fence_gate[in_wall=false,powered=false,facing=west,open=true]","183:6":"spruce_fence_gate[in_wall=false,powered=false,facing=north,open=true]","183:7":"spruce_fence_gate[in_wall=false,powered=false,facing=east,open=true]","183:8":"spruce_fence_gate[in_wall=false,powered=true,facing=south,open=false]","183:9":"spruce_fence_gate[in_wall=false,powered=true,facing=west,open=false]","183:10":"spruce_fence_gate[in_wall=false,powered=true,facing=north,open=false]","183:11":"spruce_fence_gate[in_wall=false,powered=true,facing=east,open=false]","183:12":"spruce_fence_gate[in_wall=false,powered=true,facing=south,open=true]","183:13":"spruce_fence_gate[in_wall=false,powered=true,facing=west,open=true]","183:14":"spruce_fence_gate[in_wall=false,powered=true,facing=north,open=true]","183:15":"spruce_fence_gate[in_wall=false,powered=true,facing=east,open=true]","184:0":"birch_fence_gate[in_wall=false,powered=false,facing=south,open=false]","184:1":"birch_fence_gate[in_wall=false,powered=false,facing=west,open=false]","184:2":"birch_fence_gate[in_wall=false,powered=false,facing=north,open=false]","184:3":"birch_fence_gate[in_wall=false,powered=false,facing=east,open=false]","184:4":"birch_fence_gate[in_wall=false,powered=false,facing=south,open=true]","184:5":"birch_fence_gate[in_wall=false,powered=false,facing=west,open=true]","184:6":"birch_fence_gate[in_wall=false,powered=false,facing=north,open=true]","184:7":"birch_fence_gate[in_wall=false,powered=false,facing=east,open=true]","184:8":"birch_fence_gate[in_wall=false,powered=true,facing=south,open=false]","184:9":"birch_fence_gate[in_wall=false,powered=true,facing=west,open=false]","184:10":"birch_fence_gate[in_wall=false,powered=true,facing=north,open=false]","184:11":"birch_fence_gate[in_wall=false,powered=true,facing=east,open=false]","184:12":"birch_fence_gate[in_wall=false,powered=true,facing=south,open=true]","184:13":"birch_fence_gate[in_wall=false,powered=true,facing=west,open=true]","184:14":"birch_fence_gate[in_wall=false,powered=true,facing=north,open=true]","184:15":"birch_fence_gate[in_wall=false,powered=true,facing=east,open=true]","185:0":"jungle_fence_gate[in_wall=false,powered=false,facing=south,open=false]","185:1":"jungle_fence_gate[in_wall=false,powered=false,facing=west,open=false]","185:2":"jungle_fence_gate[in_wall=false,powered=false,facing=north,open=false]","185:3":"jungle_fence_gate[in_wall=false,powered=false,facing=east,open=false]","185:4":"jungle_fence_gate[in_wall=false,powered=false,facing=south,open=true]","185:5":"jungle_fence_gate[in_wall=false,powered=false,facing=west,open=true]","185:6":"jungle_fence_gate[in_wall=false,powered=false,facing=north,open=true]","185:7":"jungle_fence_gate[in_wall=false,powered=false,facing=east,open=true]","185:8":"jungle_fence_gate[in_wall=false,powered=true,facing=south,open=false]","185:9":"jungle_fence_gate[in_wall=false,powered=true,facing=west,open=false]","185:10":"jungle_fence_gate[in_wall=false,powered=true,facing=north,open=false]","185:11":"jungle_fence_gate[in_wall=false,powered=true,facing=east,open=false]","185:12":"jungle_fence_gate[in_wall=false,powered=true,facing=south,open=true]","185:13":"jungle_fence_gate[in_wall=false,powered=true,facing=west,open=true]","185:14":"jungle_fence_gate[in_wall=false,powered=true,facing=north,open=true]","185:15":"jungle_fence_gate[in_wall=false,powered=true,facing=east,open=true]","186:0":"dark_oak_fence_gate[in_wall=false,powered=false,facing=south,open=false]","186:1":"dark_oak_fence_gate[in_wall=false,powered=false,facing=west,open=false]","186:2":"dark_oak_fence_gate[in_wall=false,powered=false,facing=north,open=false]","186:3":"dark_oak_fence_gate[in_wall=false,powered=false,facing=east,open=false]","186:4":"dark_oak_fence_gate[in_wall=false,powered=false,facing=south,open=true]","186:5":"dark_oak_fence_gate[in_wall=false,powered=false,facing=west,open=true]","186:6":"dark_oak_fence_gate[in_wall=false,powered=false,facing=north,open=true]","186:7":"dark_oak_fence_gate[in_wall=false,powered=false,facing=east,open=true]","186:8":"dark_oak_fence_gate[in_wall=false,powered=true,facing=south,open=false]","186:9":"dark_oak_fence_gate[in_wall=false,powered=true,facing=west,open=false]","186:10":"dark_oak_fence_gate[in_wall=false,powered=true,facing=north,open=false]","186:11":"dark_oak_fence_gate[in_wall=false,powered=true,facing=east,open=false]","186:12":"dark_oak_fence_gate[in_wall=false,powered=true,facing=south,open=true]","186:13":"dark_oak_fence_gate[in_wall=false,powered=true,facing=west,open=true]","186:14":"dark_oak_fence_gate[in_wall=false,powered=true,facing=north,open=true]","186:15":"dark_oak_fence_gate[in_wall=false,powered=true,facing=east,open=true]","187:0":"acacia_fence_gate[in_wall=false,powered=false,facing=south,open=false]","187:1":"acacia_fence_gate[in_wall=false,powered=false,facing=west,open=false]","187:2":"acacia_fence_gate[in_wall=false,powered=false,facing=north,open=false]","187:3":"acacia_fence_gate[in_wall=false,powered=false,facing=east,open=false]","187:4":"acacia_fence_gate[in_wall=false,powered=false,facing=south,open=true]","187:5":"acacia_fence_gate[in_wall=false,powered=false,facing=west,open=true]","187:6":"acacia_fence_gate[in_wall=false,powered=false,facing=north,open=true]","187:7":"acacia_fence_gate[in_wall=false,powered=false,facing=east,open=true]","187:8":"acacia_fence_gate[in_wall=false,powered=true,facing=south,open=false]","187:9":"acacia_fence_gate[in_wall=false,powered=true,facing=west,open=false]","187:10":"acacia_fence_gate[in_wall=false,powered=true,facing=north,open=false]","187:11":"acacia_fence_gate[in_wall=false,powered=true,facing=east,open=false]","187:12":"acacia_fence_gate[in_wall=false,powered=true,facing=south,open=true]","187:13":"acacia_fence_gate[in_wall=false,powered=true,facing=west,open=true]","187:14":"acacia_fence_gate[in_wall=false,powered=true,facing=north,open=true]","187:15":"acacia_fence_gate[in_wall=false,powered=true,facing=east,open=true]","188:0":"spruce_fence[east=false,south=false,north=false,west=false]","189:0":"birch_fence[east=false,south=false,north=false,west=false]","190:0":"jungle_fence[east=false,south=false,north=false,west=false]","191:0":"dark_oak_fence[east=false,south=false,north=false,west=false]","192:0":"acacia_fence[east=false,south=false,north=false,west=false]","193:0":"spruce_door[hinge=right,half=lower,powered=false,facing=east,open=false]","193:1":"spruce_door[hinge=right,half=lower,powered=false,facing=south,open=false]","193:2":"spruce_door[hinge=right,half=lower,powered=false,facing=west,open=false]","193:3":"spruce_door[hinge=right,half=lower,powered=false,facing=north,open=false]","193:4":"spruce_door[hinge=right,half=lower,powered=false,facing=east,open=true]","193:5":"spruce_door[hinge=right,half=lower,powered=false,facing=south,open=true]","193:6":"spruce_door[hinge=right,half=lower,powered=false,facing=west,open=true]","193:7":"spruce_door[hinge=right,half=lower,powered=false,facing=north,open=true]","193:8":"spruce_door[hinge=left,half=upper,powered=false,facing=east,open=false]","193:9":"spruce_door[hinge=right,half=upper,powered=false,facing=east,open=false]","193:10":"spruce_door[hinge=left,half=upper,powered=true,facing=east,open=false]","193:11":"spruce_door[hinge=right,half=upper,powered=true,facing=east,open=false]","194:0":"birch_door[hinge=right,half=lower,powered=false,facing=east,open=false]","194:1":"birch_door[hinge=right,half=lower,powered=false,facing=south,open=false]","194:2":"birch_door[hinge=right,half=lower,powered=false,facing=west,open=false]","194:3":"birch_door[hinge=right,half=lower,powered=false,facing=north,open=false]","194:4":"birch_door[hinge=right,half=lower,powered=false,facing=east,open=true]","194:5":"birch_door[hinge=right,half=lower,powered=false,facing=south,open=true]","194:6":"birch_door[hinge=right,half=lower,powered=false,facing=west,open=true]","194:7":"birch_door[hinge=right,half=lower,powered=false,facing=north,open=true]","194:8":"birch_door[hinge=left,half=upper,powered=false,facing=east,open=false]","194:9":"birch_door[hinge=right,half=upper,powered=false,facing=east,open=false]","194:10":"birch_door[hinge=left,half=upper,powered=true,facing=east,open=false]","194:11":"birch_door[hinge=right,half=upper,powered=true,facing=east,open=false]","195:0":"jungle_door[hinge=right,half=lower,powered=false,facing=east,open=false]","195:1":"jungle_door[hinge=right,half=lower,powered=false,facing=south,open=false]","195:2":"jungle_door[hinge=right,half=lower,powered=false,facing=west,open=false]","195:3":"jungle_door[hinge=right,half=lower,powered=false,facing=north,open=false]","195:4":"jungle_door[hinge=right,half=lower,powered=false,facing=east,open=true]","195:5":"jungle_door[hinge=right,half=lower,powered=false,facing=south,open=true]","195:6":"jungle_door[hinge=right,half=lower,powered=false,facing=west,open=true]","195:7":"jungle_door[hinge=right,half=lower,powered=false,facing=north,open=true]","195:8":"jungle_door[hinge=left,half=upper,powered=false,facing=east,open=false]","195:9":"jungle_door[hinge=right,half=upper,powered=false,facing=east,open=false]","195:10":"jungle_door[hinge=left,half=upper,powered=true,facing=east,open=false]","195:11":"jungle_door[hinge=right,half=upper,powered=true,facing=east,open=false]","196:0":"acacia_door[hinge=right,half=lower,powered=false,facing=east,open=false]","196:1":"acacia_door[hinge=right,half=lower,powered=false,facing=south,open=false]","196:2":"acacia_door[hinge=right,half=lower,powered=false,facing=west,open=false]","196:3":"acacia_door[hinge=right,half=lower,powered=false,facing=north,open=false]","196:4":"acacia_door[hinge=right,half=lower,powered=false,facing=east,open=true]","196:5":"acacia_door[hinge=right,half=lower,powered=false,facing=south,open=true]","196:6":"acacia_door[hinge=right,half=lower,powered=false,facing=west,open=true]","196:7":"acacia_door[hinge=right,half=lower,powered=false,facing=north,open=true]","196:8":"acacia_door[hinge=left,half=upper,powered=false,facing=east,open=false]","196:9":"acacia_door[hinge=right,half=upper,powered=false,facing=east,open=false]","196:10":"acacia_door[hinge=left,half=upper,powered=true,facing=east,open=false]","196:11":"acacia_door[hinge=right,half=upper,powered=true,facing=east,open=false]","197:0":"dark_oak_door[hinge=right,half=lower,powered=false,facing=east,open=false]","197:1":"dark_oak_door[hinge=right,half=lower,powered=false,facing=south,open=false]","197:2":"dark_oak_door[hinge=right,half=lower,powered=false,facing=west,open=false]","197:3":"dark_oak_door[hinge=right,half=lower,powered=false,facing=north,open=false]","197:4":"dark_oak_door[hinge=right,half=lower,powered=false,facing=east,open=true]","197:5":"dark_oak_door[hinge=right,half=lower,powered=false,facing=south,open=true]","197:6":"dark_oak_door[hinge=right,half=lower,powered=false,facing=west,open=true]","197:7":"dark_oak_door[hinge=right,half=lower,powered=false,facing=north,open=true]","197:8":"dark_oak_door[hinge=left,half=upper,powered=false,facing=east,open=false]","197:9":"dark_oak_door[hinge=right,half=upper,powered=false,facing=east,open=false]","197:10":"dark_oak_door[hinge=left,half=upper,powered=true,facing=east,open=false]","197:11":"dark_oak_door[hinge=right,half=upper,powered=true,facing=east,open=false]","198:0":"end_rod[facing=down]","198:1":"end_rod[facing=up]","198:2":"end_rod[facing=north]","198:3":"end_rod[facing=south]","198:4":"end_rod[facing=west]","198:5":"end_rod[facing=east]","199:0":"chorus_plant[east=false,south=false,north=false,west=false,up=false,down=false]","200:0":"chorus_flower[age=0]","200:1":"chorus_flower[age=1]","200:2":"chorus_flower[age=2]","200:3":"chorus_flower[age=3]","200:4":"chorus_flower[age=4]","200:5":"chorus_flower[age=5]","201:0":"purpur_block","202:0":"purpur_pillar[axis=y]","202:4":"purpur_pillar[axis=x]","202:8":"purpur_pillar[axis=z]","203:0":"purpur_stairs[half=bottom,shape=straight,facing=east]","203:1":"purpur_stairs[half=bottom,shape=straight,facing=west]","203:2":"purpur_stairs[half=bottom,shape=straight,facing=south]","203:3":"purpur_stairs[half=bottom,shape=straight,facing=north]","203:4":"purpur_stairs[half=top,shape=straight,facing=east]","203:5":"purpur_stairs[half=top,shape=straight,facing=west]","203:6":"purpur_stairs[half=top,shape=straight,facing=south]","203:7":"purpur_stairs[half=top,shape=straight,facing=north]","204:0":"purpur_slab[type=double]","205:0":"purpur_slab[type=bottom]","205:8":"purpur_slab[type=top]","206:0":"end_stone_bricks","207:0":"beetroots[age=0]","207:1":"beetroots[age=1]","207:2":"beetroots[age=2]","207:3":"beetroots[age=3]","208:0":"grass_path","209:0":"end_gateway","210:0":"repeating_command_block[conditional=false,facing=down]","210:1":"repeating_command_block[conditional=false,facing=up]","210:2":"repeating_command_block[conditional=false,facing=north]","210:3":"repeating_command_block[conditional=false,facing=south]","210:4":"repeating_command_block[conditional=false,facing=west]","210:5":"repeating_command_block[conditional=false,facing=east]","210:8":"repeating_command_block[conditional=true,facing=down]","210:9":"repeating_command_block[conditional=true,facing=up]","210:10":"repeating_command_block[conditional=true,facing=north]","210:11":"repeating_command_block[conditional=true,facing=south]","210:12":"repeating_command_block[conditional=true,facing=west]","210:13":"repeating_command_block[conditional=true,facing=east]","211:0":"chain_command_block[conditional=false,facing=down]","211:1":"chain_command_block[conditional=false,facing=up]","211:2":"chain_command_block[conditional=false,facing=north]","211:3":"chain_command_block[conditional=false,facing=south]","211:4":"chain_command_block[conditional=false,facing=west]","211:5":"chain_command_block[conditional=false,facing=east]","211:8":"chain_command_block[conditional=true,facing=down]","211:9":"chain_command_block[conditional=true,facing=up]","211:10":"chain_command_block[conditional=true,facing=north]","211:11":"chain_command_block[conditional=true,facing=south]","211:12":"chain_command_block[conditional=true,facing=west]","211:13":"chain_command_block[conditional=true,facing=east]","212:0":"frosted_ice[age=0]","212:1":"frosted_ice[age=1]","212:2":"frosted_ice[age=2]","212:3":"frosted_ice[age=3]","213:0":"magma_block","214:0":"nether_wart_block","215:0":"red_nether_bricks","216:0":"bone_block[axis=y]","216:4":"bone_block[axis=x]","216:8":"bone_block[axis=z]","217:0":"structure_void","218:0":"observer[powered=false,facing=down]","218:1":"observer[powered=false,facing=up]","218:2":"observer[powered=false,facing=north]","218:3":"observer[powered=false,facing=south]","218:4":"observer[powered=false,facing=west]","218:5":"observer[powered=false,facing=east]","218:8":"observer[powered=true,facing=down]","218:9":"observer[powered=true,facing=up]","218:10":"observer[powered=true,facing=north]","218:11":"observer[powered=true,facing=south]","218:12":"observer[powered=true,facing=west]","218:13":"observer[powered=true,facing=east]","219:0":"white_shulker_box[facing=down]","219:1":"white_shulker_box[facing=up]","219:2":"white_shulker_box[facing=north]","219:3":"white_shulker_box[facing=south]","219:4":"white_shulker_box[facing=west]","219:5":"white_shulker_box[facing=east]","220:0":"orange_shulker_box[facing=down]","220:1":"orange_shulker_box[facing=up]","220:2":"orange_shulker_box[facing=north]","220:3":"orange_shulker_box[facing=south]","220:4":"orange_shulker_box[facing=west]","220:5":"orange_shulker_box[facing=east]","221:0":"magenta_shulker_box[facing=down]","221:1":"magenta_shulker_box[facing=up]","221:2":"magenta_shulker_box[facing=north]","221:3":"magenta_shulker_box[facing=south]","221:4":"magenta_shulker_box[facing=west]","221:5":"magenta_shulker_box[facing=east]","222:0":"light_blue_shulker_box[facing=down]","222:1":"light_blue_shulker_box[facing=up]","222:2":"light_blue_shulker_box[facing=north]","222:3":"light_blue_shulker_box[facing=south]","222:4":"light_blue_shulker_box[facing=west]","222:5":"light_blue_shulker_box[facing=east]","223:0":"yellow_shulker_box[facing=down]","223:1":"yellow_shulker_box[facing=up]","223:2":"yellow_shulker_box[facing=north]","223:3":"yellow_shulker_box[facing=south]","223:4":"yellow_shulker_box[facing=west]","223:5":"yellow_shulker_box[facing=east]","224:0":"lime_shulker_box[facing=down]","224:1":"lime_shulker_box[facing=up]","224:2":"lime_shulker_box[facing=north]","224:3":"lime_shulker_box[facing=south]","224:4":"lime_shulker_box[facing=west]","224:5":"lime_shulker_box[facing=east]","225:0":"pink_shulker_box[facing=down]","225:1":"pink_shulker_box[facing=up]","225:2":"pink_shulker_box[facing=north]","225:3":"pink_shulker_box[facing=south]","225:4":"pink_shulker_box[facing=west]","225:5":"pink_shulker_box[facing=east]","226:0":"gray_shulker_box[facing=down]","226:1":"gray_shulker_box[facing=up]","226:2":"gray_shulker_box[facing=north]","226:3":"gray_shulker_box[facing=south]","226:4":"gray_shulker_box[facing=west]","226:5":"gray_shulker_box[facing=east]","227:0":"light_gray_shulker_box[facing=down]","227:1":"light_gray_shulker_box[facing=up]","227:2":"light_gray_shulker_box[facing=north]","227:3":"light_gray_shulker_box[facing=south]","227:4":"light_gray_shulker_box[facing=west]","227:5":"light_gray_shulker_box[facing=east]","228:0":"cyan_shulker_box[facing=down]","228:1":"cyan_shulker_box[facing=up]","228:2":"cyan_shulker_box[facing=north]","228:3":"cyan_shulker_box[facing=south]","228:4":"cyan_shulker_box[facing=west]","228:5":"cyan_shulker_box[facing=east]","229:0":"purple_shulker_box[facing=down]","229:1":"purple_shulker_box[facing=up]","229:2":"purple_shulker_box[facing=north]","229:3":"purple_shulker_box[facing=south]","229:4":"purple_shulker_box[facing=west]","229:5":"purple_shulker_box[facing=east]","230:0":"blue_shulker_box[facing=down]","230:1":"blue_shulker_box[facing=up]","230:2":"blue_shulker_box[facing=north]","230:3":"blue_shulker_box[facing=south]","230:4":"blue_shulker_box[facing=west]","230:5":"blue_shulker_box[facing=east]","231:0":"brown_shulker_box[facing=down]","231:1":"brown_shulker_box[facing=up]","231:2":"brown_shulker_box[facing=north]","231:3":"brown_shulker_box[facing=south]","231:4":"brown_shulker_box[facing=west]","231:5":"brown_shulker_box[facing=east]","232:0":"green_shulker_box[facing=down]","232:1":"green_shulker_box[facing=up]","232:2":"green_shulker_box[facing=north]","232:3":"green_shulker_box[facing=south]","232:4":"green_shulker_box[facing=west]","232:5":"green_shulker_box[facing=east]","233:0":"red_shulker_box[facing=down]","233:1":"red_shulker_box[facing=up]","233:2":"red_shulker_box[facing=north]","233:3":"red_shulker_box[facing=south]","233:4":"red_shulker_box[facing=west]","233:5":"red_shulker_box[facing=east]","234:0":"black_shulker_box[facing=down]","234:1":"black_shulker_box[facing=up]","234:2":"black_shulker_box[facing=north]","234:3":"black_shulker_box[facing=south]","234:4":"black_shulker_box[facing=west]","234:5":"black_shulker_box[facing=east]","235:0":"white_glazed_terracotta[facing=south]","235:1":"white_glazed_terracotta[facing=west]","235:2":"white_glazed_terracotta[facing=north]","235:3":"white_glazed_terracotta[facing=east]","236:0":"orange_glazed_terracotta[facing=south]","236:1":"orange_glazed_terracotta[facing=west]","236:2":"orange_glazed_terracotta[facing=north]","236:3":"orange_glazed_terracotta[facing=east]","237:0":"magenta_glazed_terracotta[facing=south]","237:1":"magenta_glazed_terracotta[facing=west]","237:2":"magenta_glazed_terracotta[facing=north]","237:3":"magenta_glazed_terracotta[facing=east]","238:0":"light_blue_glazed_terracotta[facing=south]","238:1":"light_blue_glazed_terracotta[facing=west]","238:2":"light_blue_glazed_terracotta[facing=north]","238:3":"light_blue_glazed_terracotta[facing=east]","239:0":"yellow_glazed_terracotta[facing=south]","239:1":"yellow_glazed_terracotta[facing=west]","239:2":"yellow_glazed_terracotta[facing=north]","239:3":"yellow_glazed_terracotta[facing=east]","240:0":"lime_glazed_terracotta[facing=south]","240:1":"lime_glazed_terracotta[facing=west]","240:2":"lime_glazed_terracotta[facing=north]","240:3":"lime_glazed_terracotta[facing=east]","241:0":"pink_glazed_terracotta[facing=south]","241:1":"pink_glazed_terracotta[facing=west]","241:2":"pink_glazed_terracotta[facing=north]","241:3":"pink_glazed_terracotta[facing=east]","242:0":"gray_glazed_terracotta[facing=south]","242:1":"gray_glazed_terracotta[facing=west]","242:2":"gray_glazed_terracotta[facing=north]","242:3":"gray_glazed_terracotta[facing=east]","243:0":"light_gray_glazed_terracotta[facing=south]","243:1":"light_gray_glazed_terracotta[facing=west]","243:2":"light_gray_glazed_terracotta[facing=north]","243:3":"light_gray_glazed_terracotta[facing=east]","244:0":"cyan_glazed_terracotta[facing=south]","244:1":"cyan_glazed_terracotta[facing=west]","244:2":"cyan_glazed_terracotta[facing=north]","244:3":"cyan_glazed_terracotta[facing=east]","245:0":"purple_glazed_terracotta[facing=south]","245:1":"purple_glazed_terracotta[facing=west]","245:2":"purple_glazed_terracotta[facing=north]","245:3":"purple_glazed_terracotta[facing=east]","246:0":"blue_glazed_terracotta[facing=south]","246:1":"blue_glazed_terracotta[facing=west]","246:2":"blue_glazed_terracotta[facing=north]","246:3":"blue_glazed_terracotta[facing=east]","247:0":"brown_glazed_terracotta[facing=south]","247:1":"brown_glazed_terracotta[facing=west]","247:2":"brown_glazed_terracotta[facing=north]","247:3":"brown_glazed_terracotta[facing=east]","248:0":"green_glazed_terracotta[facing=south]","248:1":"green_glazed_terracotta[facing=west]","248:2":"green_glazed_terracotta[facing=north]","248:3":"green_glazed_terracotta[facing=east]","249:0":"red_glazed_terracotta[facing=south]","249:1":"red_glazed_terracotta[facing=west]","249:2":"red_glazed_terracotta[facing=north]","249:3":"red_glazed_terracotta[facing=east]","250:0":"black_glazed_terracotta[facing=south]","250:1":"black_glazed_terracotta[facing=west]","250:2":"black_glazed_terracotta[facing=north]","250:3":"black_glazed_terracotta[facing=east]","251:0":"white_concrete","251:1":"orange_concrete","251:2":"magenta_concrete","251:3":"light_blue_concrete","251:4":"yellow_concrete","251:5":"lime_concrete","251:6":"pink_concrete","251:7":"gray_concrete","251:8":"light_gray_concrete","251:9":"cyan_concrete","251:10":"purple_concrete","251:11":"blue_concrete","251:12":"brown_concrete","251:13":"green_concrete","251:14":"red_concrete","251:15":"black_concrete","252:0":"white_concrete_powder","252:1":"orange_concrete_powder","252:2":"magenta_concrete_powder","252:3":"light_blue_concrete_powder","252:4":"yellow_concrete_powder","252:5":"lime_concrete_powder","252:6":"pink_concrete_powder","252:7":"gray_concrete_powder","252:8":"light_gray_concrete_powder","252:9":"cyan_concrete_powder","252:10":"purple_concrete_powder","252:11":"blue_concrete_powder","252:12":"brown_concrete_powder","252:13":"green_concrete_powder","252:14":"red_concrete_powder","252:15":"black_concrete_powder","255:0":"structure_block[mode=save]","255:1":"structure_block[mode=load]","255:2":"structure_block[mode=corner]","255:3":"structure_block[mode=data]"}`)};const ra=n.ids,ia=new Set(n.solid),aa=[`north`,`south`,`west`,`east`],oa={north:[0,-1],south:[0,1],west:[-1,0],east:[1,0]},sa={north:`west`,west:`south`,south:`east`,east:`north`};var ca=class e{w;h;l;data;constructor(e,t,n,r){this.w=e,this.h=t,this.l=n,this.data=r??new Uint16Array(e*t*n)}get size(){return[this.w,this.h,this.l]}index(e,t,n){return(e*this.h+t)*this.l+n}crop([t,n,r],[i,a,o]){if(!t&&!n&&!r&&i===this.w&&a===this.h&&o===this.l)return this;let s=new e(i,a,o);for(let e=0;e<i;e++)for(let i=0;i<a;i++){let a=this.index(t+e,n+i,r);s.data.set(this.data.subarray(a,a+o),s.index(e,i,0))}return s}inFileOrder(e){let{w:t,h:n,l:r}=this;for(let i=0;i<n;i++)for(let a=0;a<r;a++)for(let o=0,s=i*r+a;o<t;o++,s+=n*r)e(s)}};function la(e){let t=e.indexOf(`[`),n=t<0?e:e.slice(0,t),r={};if(t>=0)for(let n of e.slice(t+1).replace(/\]+$/,``).split(`,`)){let e=n.indexOf(`=`);e>=0&&(r[n.slice(0,e)]=n.slice(e+1))}return[n.replace(/^minecraft:/,``),r]}function ua(e,t){let n=Object.keys(t).sort();return e.replace(/^minecraft:/,``)+(n.length?`[${n.map(e=>`${e}=${t[e]}`).join()}]`:``)}const da=/* @__PURE__ */ new Set([`air`,`cave_air`,`void_air`,`structure_void`,`barrier`,`light`]);function eo(e,t,n){if(!(e>0&&t>0&&n>0&&e*t*n<=6e8))throw new K(`Unsupported schematic size ${e}x${t}x${n} (limit is ${6e8.toLocaleString(`en`)} blocks)`)}var to=class{raw;states;unknown=/* @__PURE__ */ new Map;index;constructor(e=!1){this.raw=e,this.states=[e?``:`air`],this.index=/* @__PURE__ */ new Map([[this.states[0],0]])}add(e){let[t,n]=la(e);e=da.has(t)&&!this.raw?`air`:ua(t,n);let r=this.index.get(e);if(r===void 0){if(this.states.length>65535)throw new K(`More than 65535 different block states`);r=this.states.length,this.index.set(e,r),this.states.push(e)}return r}};const no=e=>typeof e==`string`?ua(e,{}):e[``]?ua(e[``],{}):ua(e.Name??e.id,e.Properties??e.properties??{}),ro=e=>{let t=[`Width`,`Height`,`Length`].map(t=>e[t]&65535);return eo(...t),t},io=e=>32-Math.clz32(e);function ao(e,t,n){let r=Math.floor(t/32),i=t-r*32,a=e[r]>>>i;return i+n>32&&(a|=e[r+1]<<32-i),a&(1<<n)-1}function oo(e){let t=[0,1,2].map(t=>e.reduce((e,n)=>Math.min(e,n.origin[t]),1/0)),n=[0,1,2].map(n=>e.reduce((e,t)=>Math.max(e,t.origin[n]+t.grid.size[n]),-1/0)-t[n]);if(eo(...n),e.length===1)return[e[0].grid,t];let r=new ca(...n);for(let{origin:n,grid:i}of e){let[e,a,o]=n.map((e,n)=>e-t[n]);for(let t=0,n=0;t<i.w;t++)for(let s=0;s<i.h;s++)for(let c=0,l=r.index(e+t,a+s,o);c<i.l;c++,n++,l++)i.data[n]&&(r.data[l]=i.data[n])}return[r,t]}const so=e=>e[0]===10&&e[1]===229&&e[2]===187&&e[3]===54;function co(e){let t=q(e),n=[],r=4;for(let i of[`header`,`thumbnail`,`blocks`]){if(r+4>e.length)throw new K(`This Axiom blueprint is cut short (no ${i})`);let a=t.getInt32(r);if(a<0||r+4+a>e.length)throw new K(`This Axiom blueprint is cut short or damaged (${i})`);n.push(e.subarray(r+4,r+4+a)),r+=4+a}return n}function lo(e){try{return e()}catch(e){throw e instanceof K||uo(e)?e:new K(`This schematic is damaged or incomplete and can't be opened. Try exporting it again`)}}const uo=e=>e instanceof RangeError&&/allocation|array length|buffer/i.test(e.message);function es(e,t,n=()=>void 0){if(`Schematic`in e&&(e=e.Schematic),`BlockRegion`in e)return[`bp`,function(e,t){let n=[];for(let r of e.BlockRegion){let e=r.BlockStates.palette.map(e=>t.add(no(e)));if(!e.some(Boolean))continue;let i=/* @__PURE__ */ new Uint16Array(4096),a=r.BlockStates.data;if(e.length===1||!a?.length)i.fill(e[0]);else{let t=Math.max(4,io(e.length-1)),n=Math.floor(64/t);if(a.length*n<4096)throw new K(`Truncated block data in the Axiom blueprint`);for(let r=0;r<4096;r++){let o=e[ao(a.words,Math.floor(r/n)*64+r%n*t,t)];if(o===void 0)throw new K(`Corrupt block data in the Axiom blueprint`);i[r]=o}}n.push({at:[r.X,r.Y,r.Z],ids:i})}if(!n.length)throw new K(`Schematic contains only air`);let r=[0,1,2].map(e=>n.reduce((t,n)=>Math.min(t,n.at[e]),1/0)),i=[0,1,2].map(e=>(n.reduce((t,n)=>Math.max(t,n.at[e]),-1/0)-r[e]+1)*16);eo(...i);let a=new ca(...i);for(let{at:e,ids:t}of n){let[n,i,o]=e.map((e,t)=>(e-r[t])*16);for(let e=0;e<4096;e++)a.data[a.index(n+(e&15),i+(e>>8),o+(e>>4&15))]=t[e]}return[{origin:r.map(e=>e*16),grid:a}]}(e,t)];if(`Regions`in e)return[`litematic`,function(e,t){return Object.values(e.Regions).map(e=>{let n=[`x`,`y`,`z`].map(t=>e.Size[t]),r=[`x`,`y`,`z`].map((t,r)=>e.Position[t]+(n[r]<0?n[r]+1:0)),[i,a,o]=n.map(Math.abs);eo(i,a,o);let s=e.BlockStatePalette.map(e=>t.add(no(e))),c=Math.max(2,io(s.length-1)),{words:l}=e.BlockStates,u=new ca(i,a,o);if(l.length*32<i*a*o*c)throw new K(`Truncated block data`);let d=0;return u.inFileOrder(e=>{let t=s[ao(l,d,c)];if(t===void 0)throw new K(`Corrupt block data`);u.data[e]=t,d+=c}),{origin:r,grid:u}})}(e,t)];if(`size`in e&&`blocks`in e)return[`nbt`,function(e,t){let[n,r,i]=e.size;eo(n,r,i);let a=(e.palette?.length?e.palette:e.palettes[0]).map(e=>t.add(no(e))),o=new ca(n,r,i);for(let t of e.blocks){let[e,s,c]=t.pos,l=a[t.state];if(l===void 0||e<0||s<0||c<0||e>=n||s>=r||c>=i)throw new K(`Corrupt block data`);o.data[o.index(e,s,c)]=l}return[{origin:[0,0,0],grid:o}]}(e,t)];if(`BlockData`in e||rr(e.Blocks))return[`schem`,function(e,t){let[n,r,i]=ro(e),a=rr(e.Blocks),o=a?e.Blocks.Palette:e.Palette,s=a?e.Blocks.Data:e.BlockData,c=[];for(let[e,n]of Object.entries(o).sort((e,t)=>e[1]-t[1])){for(;c.length<n;)c.push(0);c[n]=t.add(e)}let l=new ca(n,r,i),u=0;return l.inFileOrder(e=>{let t=0,n=0,r;do{if(u>=s.length)throw new K(`Truncated block data`);if(n>28)throw new K(`Corrupt block data`);r=s[u++],t|=(r&127)<<n,n+=7}while(r>127);let i=c[t];if(i===void 0)throw new K(`Corrupt block data`);l.data[e]=i}),[{origin:[0,0,0],grid:l}]}(e,t)];if(`Blocks`in e&&`Data`in e)return[`schematic`,function(e,t,n){let[r,i,a]=ro(e),o=e.Blocks,s=e.Data,c=e.AddBlocks;if(o.length<r*i*a||s.length<r*i*a)throw new K(`Truncated block data`);let l=/* @__PURE__ */ new Map,u=new ca(r,i,a),d=/* @__PURE__ */ new Map,f=0;u.inFileOrder(e=>{let n=c&&f>>1<c.length?f&1?c[f>>1]>>4:c[f>>1]&15:0,r=o[f]+(n<<8),i=r*16+(s[f]&15);f++;let a=l.get(i);if(a===void 0){let e=((e,t)=>ra[`${e}:${t}`]||ra[`${e}:0`])(r,i&15);e===void 0&&d.set(i,0),a=t.add(e??(t.raw?`air`:`stone`)),l.set(i,a)}let p=d.get(i);p!==void 0&&d.set(i,p+1),u.data[e]=a});for(let[e,n]of d)t.unknown.set(e>>4,(t.unknown.get(e>>4)??0)+n);return t.unknown.size&&!t.raw&&n(`Warning: unknown legacy block IDs drawn as stone: ${[...t.unknown.keys()].sort((e,t)=>e-t).join(`, `)}`),function(e,t,n,r){let i=t.states.map(n),a=i.map(([e])=>e.endsWith(`_stairs`)?`stairs`:e.endsWith(`_fence`)?`fence`:e.endsWith(`_wall`)?`wall`:/(glass_pane|iron_bars)$/.test(e)?`pane`:e.endsWith(`_door`)?`door`:ia.has(e)?`solid`:``),o=a.map(e=>e!==``&&e!==`solid`);if(!o.some(Boolean))return;let s=/* @__PURE__ */ new Map,c=[],{w:l,h:u,l:d,data:f}=e,p=(e,t,n)=>e<0||t<0||n<0||e>=l||t>=u||n>=d?0:f[(e*u+t)*d+n];for(let e=0,n=0;e<l;e++)for(let r=0;r<u;r++)for(let i=0;i<d;i++,n++){let a=f[n];if(!o[a])continue;let l=aa.map(t=>p(e+oa[t][0],r,i+oa[t][1])),u=p(e,r+1,i),d=p(e,r-1,i),h=[a,...l,u,d].join(),g=s.get(h);g===void 0&&(g=t.add(m(a,l,u,d)),s.set(h,g)),c.push(n,g)}for(let e=0;e<c.length;e+=2)f[c[e]]=c[e+1];function m(e,t,n,o){let s=Object.fromEntries(aa.map((e,n)=>[e,t[n]])),c=i[e][0],l={...i[e][1]},u=a[e];if(u===`fence`||u===`wall`||u===`pane`){let e=Object.fromEntries(aa.map(e=>[e,a[s[e]]===`solid`||a[s[e]]===u]));for(let t of aa)l[t]=u===`wall`?e[t]?`low`:`none`:String(e[t]);u===`wall`&&(l.up=String(e.north!==e.south||e.east!==e.west||e.north===e.east))}else if(u===`stairs`){let e=l.facing??`north`,t=sa[sa[e]],n=n=>{let r=s[n],o=i[r][1];return a[r]===`stairs`&&o.half===l.half&&o.facing!==e&&o.facing!==t?o.facing:void 0},r=n(e),o=r||n(t);l.shape=o?(r?`outer_`:`inner_`)+(o===sa[e]?`left`:`right`):`straight`}else{let e=l.half===`upper`,t=e?o:n;if(a[t]===`door`)for(let n of e?[`facing`,`open`]:[`hinge`,`powered`]){let e=i[t][1][n];e!==void 0&&(l[n]=e)}}return r(c,l)}}(u,t,la,ua),[{origin:[0,0,0],grid:u}]}(e,t,n)];throw new K(`This kind of schematic is not supported`)}function ts(e,t=Boolean){let n=[1/0,1/0,1/0],r=[-1,-1,-1],{w:i,h:a,l:o,data:s}=e;for(let e=0,c=0;e<i;e++)for(let i=0;i<a;i++)for(let a=0;a<o;a++,c++)t(s[c])&&(e<n[0]&&(n[0]=e),i<n[1]&&(n[1]=i),a<n[2]&&(n[2]=a),r[0]=e,i>r[1]&&(r[1]=i),a>r[2]&&(r[2]=a));return r[0]<0?null:[n,[r[0]-n[0]+1,r[1]-n[1]+1,r[2]-n[2]+1]]}const ns=[`down`,`up`,`north`,`south`,`west`,`east`],rs=[[0,-1,0],[0,1,0],[0,0,-1],[0,0,1],[-1,0,0],[1,0,0]],is={solid:0,glass:1,water:2};function as(e,t,n){for(let r=(Math.floor(n/90)%4+4)%4;r>0;r--)e=e.map(([e,n,r])=>t===`y`?[1-r,n,e]:[e,r,1-n]);return e}function os(e,[t,n,r],[i,a,o]){switch(e){case`north`:return[[i,a,r],[i,n,r],[t,n,r],[t,a,r]];case`south`:return[[t,a,o],[t,n,o],[i,n,o],[i,a,o]];case`west`:return[[t,a,r],[t,n,r],[t,n,o],[t,a,o]];case`east`:return[[i,a,o],[i,n,o],[i,n,r],[i,a,r]];case`up`:return[[t,a,r],[t,a,o],[i,a,o],[i,a,r]];default:return[[t,n,o],[t,n,r],[i,n,r],[i,n,o]]}}function ss(e,t){return t.map(([t,n,r])=>e===`down`?[t,1-r]:e===`up`?[t,r]:e===`north`?[1-t,1-n]:e===`south`?[t,1-n]:e===`west`?[r,1-n]:[1-r,1-n])}const cs=e=>rs.reduce((t,n,r)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]>rs[t][0]*e[0]+rs[t][1]*e[1]+rs[t][2]*e[2]?r:t,0),ls=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],us=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ds=[121,192,90],ec=[89,174,48],tc=[63,118,228],nc=[1,.62,.28],r=[.85,.93,1],ic=[.3,.8,1],ac={glowstone:[3,!1,[1,.7,.35]],shroomlight:[3,!1,[1,.55,.25]],sea_lantern:[2.8,!1,[.7,.9,1]],ochre_froglight:[2.8,!1,[1,.8,.4]],verdant_froglight:[2.8,!1,[.6,1,.6]],pearlescent_froglight:[2.8,!1,[.95,.7,1]],lantern:[5,!0,nc],soul_lantern:[4,!0,ic],torch:[7,!0,nc],wall_torch:[7,!0,nc],soul_torch:[5,!0,ic],soul_wall_torch:[5,!0,ic],jack_o_lantern:[4,!0,nc],end_rod:[3.5,!1,r],beacon:[2,!0,r],lava:[2.5,!1,[1,.4,.08]],fire:[3.5,!1,[1,.45,.1]],soul_fire:[3,!1,ic],magma_block:[1.2,!0,[1,.35,.1]],crying_obsidian:[1.2,!0,[.6,.2,1]],amethyst_cluster:[.6,!1,[.7,.4,1]]},oc=/* @__PURE__ */ new Set([`redstone_lamp`,`furnace`,`blast_furnace`,`smoker`,`campfire`,`soul_campfire`,`redstone_torch`,`redstone_wall_torch`]),sc=e=>{let t=e.lastIndexOf(`:`);return t<0?[`minecraft`,e]:[e.slice(0,t)||`minecraft`,e.slice(t+1)]},cc=new Map([[`chain`,`iron_chain`],[`grass`,`short_grass`],[`grass_path`,`dirt_path`],[`sign`,`oak_sign`],[`wall_sign`,`oak_wall_sign`]].flatMap(([e,t])=>[[e,t],[t,e]]));var lc=class{src;res;textures=[];missing=/* @__PURE__ */ new Set;index=/* @__PURE__ */ new Map([[``,0]]);models=/* @__PURE__ */ new Map;constructor(e,t=16){this.src=e,this.res=t;let n=new b(t,t).fill(0,0,0);for(let e=0;e<t;e++)for(let r=0;r<t;r++)r<t/2==e<t/2&&n.data.set([248,0,248],(e*t+r)*4);if(this.textures.push(n),!e.read(`assets/minecraft/blockstates/stone.json`))throw Error(`No block textures found in that file. Choose the Minecraft client .jar, from .minecraft/versions`)}texture(e){let t=this.index.get(e);if(t!==void 0)return t;let[n,r]=sc(e),i=this.src.read(`assets/${n}/textures/${r}.png`),a=0;if(i){let e=ea(i);e.h>e.w&&(e=e.crop([0,0,e.w,e.w])),a=this.textures.push(e.nearest(this.res,this.res))-1}else this.missing.add(e);return this.index.set(e,a),a}model(e,t=0){let n=this.models.get(e);if(!n){let[r,i]=sc(e),a=this.src.json(`assets/${r}/models/${i}.json`)??{},o={},s=[];`parent`in a&&t<32&&([o,s]=this.model(a.parent,t+1)),n=[{...o,...a.textures},a.elements??s],this.models.set(e,n)}return n}variants(e,t){let n=this.src.json(`assets/minecraft/blockstates/${e}.json`);if(!n)return null;let r=e=>Array.isArray(e)?e[0]:e;if(n.variants){let e=null,i=-1e9;for(let[r,a]of Object.entries(n.variants)){let n=0;for(let e of r.split(`,`)){let[r,i]=e.split(`=`);i!==void 0&&(n+=r in t?t[r]===i?100:-1e3:+!![`false`,`bottom`,`lower`,`north`,`straight`,`y`,`0`].includes(i))}n>i&&(e=a,i=n)}return[r(e)]}let i=e=>e.OR?e.OR.some(i):e.AND?e.AND.every(i):Object.entries(e).every(([e,n])=>{let r=String(n);return r.split(`|`).includes(t[e]??(r.includes(`none`)?`none`:`false`))});return n.multipart.filter(e=>!e.when||i(e.when)).map(e=>r(e.apply))}modelQuads(e){let[t,n]=this.model(e.model),r=[],i=e.x??0,a=e.y??0;for(let o of n){let n=o.from.map(e=>e/16),s=o.to.map(e=>e/16);for(let[c,l]of Object.entries(o.faces??{})){let u=l.texture,d=os(c,n,s),f;for(let e=0;e<16;e++)typeof u==`string`&&u.startsWith(`#`)&&(u=t[u.slice(1)]??`missing`),typeof u==`object`&&(u=u.sprite??`missing`);if(l.uv){let[e,t,n,r]=l.uv.map(e=>e/16);f=[[e,t],[e,r],[n,r],[n,t]]}else f=ss(c,d);let p=Math.floor((l.rotation??0)/90);f=f.map((e,t)=>f[(t+p)%4]);let m=o.rotation;if(m){let e=(m.origin??[8,8,8]).map(e=>e/16);for(let[t,n]of m.axis?[[m.axis,m.angle??0]]:[...`xyz`].map(e=>[e,m[e]??0])){if(!n)continue;let r=`xyz`.indexOf(t),i=(r+1)%3,a=(r+2)%3,o=Math.cos(n*Math.PI/180),s=Math.sin(n*Math.PI/180),c=m.rescale&&Math.abs(o)>.001?1/Math.abs(o):1;d=d.map(t=>{let n=us(t,e),r=[...t];return r[i]=(o*n[i]-s*n[a])*c+e[i],r[a]=(s*n[i]+o*n[a])*c+e[a],r})}}d=as(as(d,`x`,i),`y`,a);let h=-1;if(l.cullface){let e=rs[ns.indexOf(l.cullface)];e&&(h=cs(as(as([e.map(e=>e*.5+.5)],`x`,i),`y`,a)[0].map(e=>e*2-1)))}e.uvlock&&(i||a)&&(f=ss(ns[cs(ls(us(d[1],d[0]),us(d[3],d[0])))],d)),r.push({p:d,uv:f,tex:u,cull:h,tinted:`tintindex`in l})}}return r}box(e,t,n,r=!1){let i=[e[1]===0,t[1]===16,e[2]===0,t[2]===16,e[0]===0,t[0]===16];return ns.map((a,o)=>{let s=os(a,e.map(e=>e/16),t.map(e=>e/16));return{p:s,uv:ss(a,s),tex:n,cull:i[o]?o:-1,tinted:r}})}special(e,t){let n={north:0,east:90,south:180,west:270}[t.facing??`north`]??0,r=e=>e.map(e=>({...e,p:as(e.p,`y`,n),cull:-1}));if(e.endsWith(`chest`))return r([...this.box([1,0,1],[15,14,15],e===`ender_chest`?`block/obsidian`:`block/oak_planks`),...this.box([7,7,0],[9,11,1],`block/iron_block`)]);if(e.endsWith(`shulker_box`))return this.box([0,0,0],[16,16,16],`block/${e}`);if(e.endsWith(`_bed`))return[...this.box([0,3,0],[16,9,16],`block/${e.slice(0,-4)}_wool`),...this.box([0,0,0],[16,3,16],`block/oak_planks`),...t.part===`head`?r(this.box([2,9,1],[14,11,7],`block/white_wool`)):[]];if(e.endsWith(`_sign`)){let n=`block/${e.replaceAll(`_wall`,``).replaceAll(`_hanging`,``).replace(/_sign$/,``)}_planks`;return e.includes(`_wall_`)?r(this.box([0,4,14],[16,12,16],n)):[...[0,1,7,8,9,15].includes(Number(t.rotation??0))?this.box([0,7,7],[16,15,9],n):this.box([7,7,0],[9,15,16],n),...this.box([7,0,7],[9,7,9],n)]}return e.endsWith(`_banner`)?r(this.box([2,0,13],[14,16,14],`block/${e.replace(/(_wall)?_banner$/,``)}_wool`)):/_(head|skull)$/.test(e)?this.box([4,0,4],[12,8,12],e.includes(`skeleton`)?`block/bone_block_side`:`block/brown_terracotta`):null}block(e){let[t,n]=la(e),r=e=>!!this.src.read(`assets/minecraft/blockstates/${e}.json`),i=cc.get(t);i&&!r(t)&&r(i)&&(t=i);let a=[],o=is.solid,s=0,c=n.waterlogged===`true`||[`seagrass`,`tall_seagrass`,`kelp`,`kelp_plant`,`bubble_column`].includes(t),l=t===`water`,u=n.covered===`true`;if(l||t===`lava`){let e=Number(n.level??0);a=this.box([0,0,0],[16,u||e>=8?16:14.2-e*1.7,16],`block/${t}_still`,l),a[1].cull=1,o=l?is.water:is.solid,s=l?1:2}else{let e=this.special(t,n),r=e?null:this.variants(t,n);e?a=e:r?a=r.flatMap(e=>this.modelQuads(e)):(this.missing.add(t),a=this.box([0,0,0],[16,16,16],``)),(t.includes(`glass`)||[`ice`,`slime_block`,`honey_block`].includes(t))&&(o=is.glass,s=10+ui(new TextEncoder().encode(t.replace(/_pane$/,``)))%1e5)}let d=function(e,t){if(e===`spruce_leaves`)return[97,153,97];if(e===`birch_leaves`)return[128,167,85];if(e===`cherry_leaves`||e===`pale_oak_leaves`)return[255,255,255];if(e.endsWith(`_leaves`)||e===`vine`)return ec;if(e===`lily_pad`)return[32,128,48];if(e===`redstone_wire`){let e=Number(t.power??0)/15;return[Math.trunc(76+179*e),Math.trunc(40*e),0]}return[`water`,`water_cauldron`,`bubble_column`].includes(e)?tc:e.endsWith(`_stem`)?[190,170,40]:ds}(t,n),[f,p,m]=function(e,t){return Object.hasOwn(ac,e)?ac[e]:(oc.has(e)||e.endsWith(`candle`))&&(t.lit??(e===`campfire`?`true`:`false`))===`true`?[3,!0,e===`soul_campfire`?ic:e.startsWith(`redstone_`)&&e.includes(`torch`)?[1,.25,.1]:nc]:[0,!1,[0,0,0]]}(t,n),h=a.map(e=>({p:e.p,uv:e.uv,tex:this.texture(e.tex),cull:e.cull,tint:e.tinted?d:[255,255,255],mat:o,group:s,emit:f,bright:p}));if(c&&!l){let e=this.box([0,0,0],[16,u?16:14.2,16],`block/water_still`);e[1].cull=1,h.push(...e.map(e=>({p:e.p,uv:e.uv,tex:this.texture(e.tex),cull:e.cull,tint:tc,mat:is.water,group:1,emit:0,bright:!1})))}return{name:t,quads:h,emit:f,color:m,water:c||l,group:s}}};const uc=/* @__PURE__ */ new Set([``,`air`,`cave_air`,`void_air`,`structure_void`]),dc=e=>e.split(`[`)[0].includes(`:`)?e:`minecraft:${e}`;function el(e){let[t,n]=la(e);return{Name:dc(t),...Object.keys(n).length?{Properties:n}:{}}}const tl=e=>e>4903,nl=e=>{let{Name:t,Properties:n}=el(e);return n?{id:t,properties:n}:t},rl=e=>typeof e==`string`?{"":e}:e;function il(e){let t=/* @__PURE__ */ new Map;return[e.map(e=>{let n=t.get(e);return n===void 0&&(n=t.size,t.set(e,n)),n}),[...t.keys()]]}const al=`void_air`;var ol=class{path;nbt;header=null;thumbnail=null;kind;regions;states;unknown;name=``;author=``;version=0;dated=!1;keys=[];size;contents=[];entities=0;lost=0;one=null;constructor(e,t){this.path=e,so(t)&&([this.header,this.thumbnail,t]=lo(()=>co(t))),this.nbt=lo(()=>nr(t)),lo(()=>this.read())}read(){let e=ir(this.nbt),t=new to(!0);[this.kind,this.regions]=es(e,t),this.states=t.states,this.unknown=t.unknown;let n=e.Schematic??e,r=this.header?ir(this.header):rr(n.Metadata)?n.Metadata:{};this.name=String(r.Name??``),this.author=String(r.Author??``)||(typeof n.author==`string`?n.author:``);let i=Number(n.MinecraftDataVersion??n.DataVersion??e.DataVersion??0);this.version=this.kind===`schematic`?2586:i||1631,this.dated=this.kind!==`schematic`&&!!i,this.keys=this.kind===`litematic`?Object.keys(e.Regions):[],this.size=[0,1,2].map(e=>this.regions.reduce((t,n)=>Math.max(t,n.origin[e]+n.grid.size[e]),-1/0)-this.low[e]),this.extras(e,n)}get low(){return[0,1,2].map(e=>this.regions.reduce((t,n)=>Math.min(t,n.origin[e]),1/0))}merged(){return this.one??=oo(this.regions)}box(){let[e]=this.merged(),t=this.states.map(e=>e===``||e===`void_air`);return this.kind===`bp`&&ts(e,e=>!t[e])||[[0,0,0],e.size]}extras(e,t){let n=q(this.nbt),r=this.low,i=(e,t,r,i=``)=>{let[a]=ii(n,e),o=a.get(i),s=o?ii(n,o.body)[0]:a,c=[`Id`,`id`].map(e=>a.get(e)).find(e=>e?.kind===8);if(!c)return;let l=new dr;for(let[e,t]of s)[`Id`,`id`,`Pos`,`x`,`y`,`z`,`ContentVersion`].includes(e)||l.bytes(this.nbt.subarray(t.start,t.end));this.contents.push({at:r.map((e,n)=>e+t[n]),id:new TextDecoder().decode(this.nbt.subarray(c.body+2,c.end)),body:l.done()})},a=(e,t,r,a,o)=>{t.length&&oi(n,e).forEach((e,n)=>i(e,r(t[n]),a,o))},o=e=>[e.x,e.y,e.z],s=(e,t)=>ii(n,e.get(t).body)[0],c=ii(n,ai(n))[0];if(this.kind===`schem`){`Schematic`in e&&(c=s(c,`Schematic`));let n=rr(t.Blocks),r=n?t.Blocks:t,i=n?s(c,`Blocks`):c;for(let e of[`BlockEntities`,`TileEntities`])e in r&&a(i.get(e).body,r[e],e=>[...e.Pos],[0,0,0],`Data`);this.entities=t.Entities?.length??0}else if(this.kind===`litematic`){let t=s(c,`Regions`);Object.entries(e.Regions).forEach(([e,n],i)=>{n.TileEntities?.length&&a(s(t,e).get(`TileEntities`).body,n.TileEntities,o,this.regions[i].origin.map((e,t)=>e-r[t])),this.entities+=n.Entities?.length??0})}else this.kind===`bp`?(e.BlockEntities?.length&&a(c.get(`BlockEntities`).body,e.BlockEntities,o,r.map(e=>-e)),this.entities=e.Entities?.length??0):this.kind===`nbt`?(e.blocks.some(e=>`nbt`in e)&&oi(n,c.get(`blocks`).body).forEach((t,r)=>{let a=e.blocks[r];a.nbt&&`id`in a.nbt&&i(ii(n,t)[0].get(`nbt`).body,a.pos,[0,0,0])}),this.entities=e.entities?.length??0):this.lost=t.TileEntities?.length??0}counts(){let e=Array(this.states.length).fill(0);for(let{grid:{data:t}}of this.regions)for(let n=0;n<t.length;n++)e[t[n]]++;return e}info(){return{path:this.path,format:this.kind,size:this.kind===`bp`?this.box()[1]:this.size,name:this.name,author:this.author,version:this.dated?this.version:0,states:this.states,counts:this.counts(),regions:this.regions.length,contents:this.contents.length,entities:this.entities,lost:this.lost,unknown_ids:[...this.unknown.values()].reduce((e,t)=>e+t,0)}}visible(e,t){let n=Array(this.states.length).fill(0),r=Math.max(0,...(t??[]).map(e=>e+1)),i=new Float64Array(r*r),a=Uint8Array.from(this.states,(t,n)=>+!!e[n]);for(let{grid:{w:e,h:o,l:s,data:c}}of this.regions){let l=s,u=o*s,d=t?new Uint16Array(c.length):null;for(let f=0,p=0;f<e;f++)for(let m=0;m<o;m++)for(let h=0;h<s;h++,p++){let g=c[p];if(f>0&&h>0&&f<e-1&&h<s-1&&m<o-1&&a[c[p+l]]&&a[c[p+1]]&&a[c[p-1]]&&a[c[p+u]]&&a[c[p-u]]&&(m===0||a[c[p-l]])||(n[g]++,!d))continue;let _=t[g]+1;if(d[p]=_,_)for(let e of[f?d[p-u]:0,m?d[p-l]:0,h?d[p-1]:0])e&&e!==_&&i[(Math.min(e,_)-1)*r+Math.max(e,_)-1]++}}let o=[];return i.forEach((e,t)=>{e&&o.push([Math.floor(t/r),t%r,e])}),{visible:n,touching:o}}surface(e,t,n=7e5){let[r]=this.merged(),i=Uint8Array.from(this.states,(t,n)=>+!!e[n]),a=Uint8Array.from(this.states,(e,n)=>+!!t[n]),o=1;for(;r.data.length/o**3>9e7;)o++;for(;;){let{w:e,h:s,l:c,data:l}=o===1?r:dl(r,o,t),u=[[],[],[],[],[]],d=(t,n,r)=>t<0||r<0||t>=e||n>=s||r>=c?0:i[l[(t*s+n)*c+r]],f=0;for(;f<s&&u[0].length<=n;f++)for(let t=0;t<c;t++)for(let n=0;n<e;n++){let e=l[(n*s+f)*c+t];if(!a[e])continue;let r=d(n,f+1,t)|d(n+1,f,t)<<1|d(n-1,f,t)<<2|d(n,f,t+1)<<3|d(n,f,t-1)<<4;r!==31&&(u[0].push(n),u[1].push(f),u[2].push(t),u[3].push(e),u[4].push(r))}let p=u[0].length;if(p>n){o=Math.max(o+1,Math.trunc(o*Math.sqrt(p*s/f/n)));continue}let m=new Uint8Array(p*9);return u.forEach((e,t)=>m.set(t<4?new Uint8Array(Uint16Array.from(e).buffer):Uint8Array.from(e),t*p*2)),{step:o,size:[e,s,c],count:p,data:ll(m)}}}save(e={},t=this.version,n=this.kind,r){let i=this.states.map(t=>t?e[t]??t:``);return n===`bp`?this.asAxiom(i,t,r):cn(n!==this.kind||n===`schematic`?this.asSponge(i,t):n===`schem`?this.sameSponge(i,t):n===`litematic`?this.sameLitematic(i,t):this.sameStructure(i,t),{level:6})}sameSponge(e,t){let n=new si(this.nbt),r=n.at()[0].has(`Schematic`)?[`Schematic`]:[],[i]=n.at(...r),[a,o]=il(e.slice(1)),s={Palette:cl(o)},c=lr(7,ul(this.regions[0].grid,[0,...a])),l={DataVersion:J(t)};return i.get(`Blocks`)?.kind===10?n.set([...r,`Blocks`],{...s,Data:c}).set(r,l):n.set(r,{...s,...i.has(`PaletteMax`)?{PaletteMax:J(o.length)}:{},BlockData:c,...l}),n.result()}sameLitematic(e,t){let n=new si(this.nbt),r=new Map(this.states.map((e,t)=>[e,t])),i=ir(this.nbt);return this.keys.forEach((t,a)=>{let o=i.Regions[t].BlockStatePalette.map(e=>r.get(no(e))),[s,c]=il(o.map(t=>e[t])),l=[];o.forEach((e,t)=>{l[e]=s[t]}),n.set([`Regions`,t],{BlockStatePalette:ur(10,c.map(el)),BlockStates:lr(12,function(e,t,n){let r=Math.ceil(e.data.length*n/64),i=new Uint32Array(r*2),a=new Uint8Array(4+r*8),o=q(a),s=0;e.inFileOrder(r=>{let a=t[e.data[r]],o=Math.floor(s/32),c=s-o*32;i[o]|=a<<c,c+n>32&&(i[o+1]|=a>>>32-c),s+=n}),o.setInt32(0,r);for(let e=0;e<r;e++)o.setUint32(4+e*8,i[e*2+1]),o.setUint32(8+e*8,i[e*2]);return a}(this.regions[a].grid,l,Math.max(2,io(c.length-1))))})}),n.set([],{MinecraftDataVersion:J(t)}).result()}sameStructure(e,t){let n=ir(this.nbt),r=new Map(this.states.map((t,n)=>[t,e[n]])),i={DataVersion:J(t)},a=e=>function(e,t){if(!tl(t))return ur(10,e.map(el));let n=e.map(nl);return n.every(e=>typeof e==`string`)?ur(8,n):ur(10,n.map(rl))}(e.map(e=>{let t=no(e);return r.get(t)??t}),t);return n.palette&&(i.palette=a(n.palette)),n.palettes&&(i.palettes=ur(9,n.palettes.map(a))),new si(this.nbt).set([],i).result()}asSponge(e,t){let[n,r]=this.merged(),[i,a]=this.box(),[o,s,c]=a;if(Math.max(...a)>65535)throw new K(`This build is too long for a .schem file`);let[l,u]=il(e.map(e=>e&&e!==`structure_void`&&e!==`void_air`?e:`air`)),d=ur(10,this.contents.map(e=>lr(10,new dr().bytes(e.body).tag(`Pos`,Int32Array.from(e.at,(e,t)=>e-i[t])).tag(`Id`,e.id).u8(0).done()))),f={...this.name?{Name:this.name}:{},...this.author?{Author:this.author}:{}};return this.kind===`bp`&&[...`XYZ`].forEach((e,t)=>{f[`WEOffset${e}`]=J(r[t]+i[t])}),ti({Version:J(2),DataVersion:J(t),Width:sr(o),Height:sr(s),Length:sr(c),PaletteMax:J(u.length),Palette:cl(u),BlockData:lr(7,ul(n.crop(i,a),l)),BlockEntities:d,...Object.keys(f).length?{Metadata:f}:{}},`Schematic`)}asAxiom(e,t,n){if(this.kind!==`bp`)throw Error(`use blueprint()`);let[r,i]=this.merged(),a=new si(this.nbt).set([],{BlockRegion:eu(r,i,e,t),DataVersion:J(t)}).result();return n?tu(new si(this.header).set([],sl).result(),n(r,e),a):tu(this.header,this.thumbnail,a)}};const sl={LockedThumbnail:or(1),ThumbnailPitch:t(30),ThumbnailYaw:t(135)},cl=e=>Object.fromEntries(e.map((e,t)=>[dc(e),J(t)])),ll=e=>{let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)};function ul(e,t){let n=new Uint8Array(4+e.data.length*(Math.max(...t)<128?1:3)),r=4;return e.inFileOrder(i=>{let a=t[e.data[i]];for(;a>127;)n[r++]=a&127|128,a>>>=7;n[r++]=a}),q(n).setInt32(0,r-4),n.subarray(0,r)}function dl(e,t,n){let r=new ca(Math.ceil(e.w/t),Math.ceil(e.h/t),Math.ceil(e.l/t));for(let i=0,a=0;i<r.w;i++)for(let o=0;o<r.h;o++)for(let s=0;s<r.l;s++,a++)e:for(let c=Math.min(t,e.h-o*t)-1;c>=0;c--)for(let l=0;l<t&&s*t+l<e.l;l++)for(let u=0;u<t&&i*t+u<e.w;u++){let d=e.data[e.index(i*t+u,o*t+c,s*t+l)];if(n[d]){r.data[a]=d;break e}}return r}function eu(e,t,n,r){let[i,a]=il(n.map(e=>e||`void_air`));a.includes(`void_air`)||a.push(al);let o=a.indexOf(al),s=a.map(tl(r)?nl:el),c=s.map(e=>ei(rl(e))),l=t.map(e=>Math.floor(e/16)),u=t.map((e,t)=>e-l[t]*16),d=e.size.map((e,t)=>u[t]+e+15>>4),f=[],p=/* @__PURE__ */ new Uint16Array(4096);for(let t=0;t<d[1];t++)for(let n=0;n<d[2];n++)for(let r=0;r<d[0];r++){let a=!1;for(let s=0;s<4096;s++){let c=r*16+(s&15)-u[0],l=t*16+(s>>8)-u[1],d=n*16+(s>>4&15)-u[2],f=c<0||l<0||d<0||c>=e.w||l>=e.h||d>=e.l?o:i[e.data[e.index(c,l,d)]];p[s]=f,f!==o&&(a=!0)}if(!a)continue;let d=[...new Set(p)].sort((e,t)=>e-t),m=new Map(d.map((e,t)=>[e,t])),h=d.every(e=>typeof s[e]==`string`),g=new dr().u8(h?8:10).i32(d.length);for(let e of d)g.bytes(h?ei(s[e]):c[e]);let _={palette:lr(9,g.done())};if(d.length>1){let e=Math.max(4,io(d.length-1)),t=Math.floor(64/e),n=Math.ceil(4096/t),r=new Uint32Array(n*2),i=new dr().i32(n);p.forEach((n,i)=>{let a=m.get(n),o=i%t*e,s=Math.floor(i/t)*2+(o>>5),c=o&31;r[s]|=a<<c,c+e>32&&(r[s+1]|=a>>>32-c)});for(let e=0;e<n;e++)i.i32(r[e*2+1]).i32(r[e*2]);_.data=lr(12,i.done())}f.push({Y:J(l[1]+t),BlockStates:_,Z:J(l[2]+n),X:J(l[0]+r)})}return ur(10,f)}function tu(e,t,n){let r=new dr().bytes(Uint8Array.of(10,229,187,54));for(let i of[e,t,cn(n,{level:6})])r.i32(i.length).bytes(i);return r.done()}const nu=e=>`data:image/png;base64,${ll(ta(ea(e).flipped().flipped(!0)))}`;function ru(e,t={}){if(e.kind===`bp`)throw new K(`This is already an Axiom blueprint`);let[n]=e.merged(),r=e.states.map(e=>e?t.changes?.[e]??e:``),i=r.map(e=>e?la(e)[0]:``),a=t.anchor===`corner`?[0,0,0]:n.size.map(e=>-(e>>1)),o=Array(r.length).fill(0);for(let e=0;e<n.data.length;e++)o[n.data[e]]++;let s=e=>o.reduce((t,n,r)=>t+(e(i[r])?n:0),0),c=s(e=>!uc.has(e));if(s(Boolean)===0)throw new K(`Schematic contains only air`);let l=ur(10,e.contents.map(e=>{let t=new dr().bytes(e.body);return[...`xyz`].forEach((n,r)=>t.tag(n,J(e.at[r]+a[r]))),lr(10,t.tag(`id`,e.id).u8(0).done())})),u=t.version??e.version,d=ti({BlockEntities:l,Entities:ur(),BlockRegion:eu(n,a,r,u),DataVersion:J(u)}),f=ti({BlockCount:J(s(e=>e!==``&&e!==`void_air`)),Tags:ur(),...sl,Name:e.name||e.path.split(/[\\/]/).pop().replace(/\.[^.]*$/,``).replace(/^[0-9a-f]{8}-/,``),Author:t.author??e.author,Version:J(2),ContainsAir:or(s(e=>e===`air`||e===`cave_air`)>0)}),p=t.draw?.(n,r);return[tu(f,p??ta(new b(96,96)),d),{size:n.size,blocks:c,contents:e.contents.length,lost:e.lost,entities:e.entities,picture:p&&nu(p)}]}function iu(e){let t=e.counts().reduce((t,n,r)=>t+(uc.has(la(e.states[r])[0])?0:n),0),n;if(!t)throw new K(`Schematic contains only air`);try{e.thumbnail?.length&&(n=nu(e.thumbnail))}catch{}return[e.save({},void 0,`schem`),{size:e.box()[1],blocks:t,contents:e.contents.length,lost:e.lost,entities:e.entities,picture:n}]}var au=new URL(`Anton-Regular-DDTWnLuj.ttf`,import.meta.url).href,ou=new URL(`Arimo-Bold-oR_IUTfm.ttf`,import.meta.url).href,su=new URL(`Bangers-Regular-DN579fIx.ttf`,import.meta.url).href,cu=new URL(`BebasNeue-Regular-37KXJlK_.ttf`,import.meta.url).href,lu=new URL(`BlackOpsOne-Regular-CbL9h_LJ.ttf`,import.meta.url).href,uu=new URL(`Bungee-Regular-BbhcPAtb.ttf`,import.meta.url).href,du=new URL(`CinzelDecorative-Bold-Duf8SfEq.ttf`,import.meta.url).href,ed=new URL(`Creepster-Regular-BBPTY9Qt.ttf`,import.meta.url).href,td=new URL(`LeagueGothic-Regular-BV-mMVRP.ttf`,import.meta.url).href,nd=new URL(`LilitaOne-Regular-DWEPn4H6.ttf`,import.meta.url).href,rd=new URL(`LuckiestGuy-Regular-B11ovD5s.ttf`,import.meta.url).href,id=new URL(`MedievalSharp-Cv3AoTFs.ttf`,import.meta.url).href,ad=new URL(`MountainsofChristmas-Bold-Bj4isWp7.ttf`,import.meta.url).href,od=new URL(`PlayfairDisplay-Bold-B6WEB7iN.ttf`,import.meta.url).href,sd=new URL(`PressStart2P-Regular-2BZhbCiP.ttf`,import.meta.url).href,cd=new URL(`Righteous-Regular-Bb80xR-s.ttf`,import.meta.url).href,ld=new URL(`RussoOne-Regular-CObpATgf.ttf`,import.meta.url).href,ud=new URL(`TitanOne-Regular-xv9-ylzg.ttf`,import.meta.url).href,dd=new URL(`axiom-bcQUUHqC.png`,import.meta.url).href;const Y={presets:{showcase:{sun_elev:44,sun_off:38,sun:[4.5,4.15,3.75],zenith:[.42,.5,.68],horizon:[.55,.6,.7],glow:[.1,.09,.08],cloud:[1.2,1.17,1.15],clouds:.45,fog:[.55,.6,.7],haze:1,stars:0,ambient:1.12,exposure:1,lights:.9,shadow_tint:[.965,.995,1.045],high_tint:[1.025,1,.965],sun_size:.09,leaf_light:.38,pixel_filter:.34,water_depth:1.7,water_body:1,haze_max:0,blur_limit:22e-5,pitch:24,aspect:1.7777777777777777,grain:.2,backdrop:`studio_dark`,vignette:.1,cutout:!0,floor:!0},showcase_light:{sun_elev:46,sun_off:38,sun:[4.6,4.3,3.9],zenith:[.62,.66,.74],horizon:[.7,.72,.76],glow:[.1,.09,.08],cloud:[1.2,1.17,1.15],clouds:.45,fog:[.7,.72,.76],haze:1,stars:0,ambient:1.12,exposure:1,lights:.9,shadow_tint:[.965,.995,1.045],high_tint:[1.025,1,.965],sun_size:.1,leaf_light:.38,pixel_filter:.34,water_depth:1.7,water_body:1,haze_max:0,blur_limit:22e-5,pitch:24,aspect:1.7777777777777777,grain:.2,backdrop:`studio_light`,vignette:.06,cutout:!0,floor:!0},showcase_hero:{sun_elev:26,sun_off:70,sun:[6.5,5.2,4],zenith:[.3,.34,.48],horizon:[.38,.4,.5],glow:[.1,.09,.08],cloud:[1.2,1.17,1.15],clouds:.45,fog:[.38,.4,.5],haze:1,stars:0,ambient:1.12,exposure:1,lights:.9,shadow_tint:[.965,.995,1.045],high_tint:[1.025,1,.965],sun_size:.07,leaf_light:.38,pixel_filter:.34,water_depth:1.7,water_body:1,haze_max:0,blur_limit:22e-5,pitch:20,aspect:1.7777777777777777,grain:.2,backdrop:`studio_dark`,vignette:.18,contrast:.36,cutout:!0,floor:!0},cloud_golden:{sun_elev:20,sun_off:58,sun:[7,4.4,2.2],zenith:[.14,.18,.46],horizon:[1,.62,.4],glow:[.9,.4,.14],cloud:[1.3,.74,.5],clouds:.55,fog:[.9,.58,.44],haze:1,stars:0,ambient:1.2,exposure:1,lights:1.5,shadow_tint:[.955,.975,1.07],high_tint:[1.06,1,.93],sun_size:.055,leaf_light:.38,pixel_filter:.34,water_depth:1.7,water_body:1,haze_max:.12,blur_limit:42e-5,pitch:15,aspect:1.7777777777777777,grain:.2,contrast:.3,saturation:1,bloom_scale:1.4,backdrop:`studio_dark`,cutout:!0},fantasy:{sun_elev:32,sun_off:48,sun:[4.1,2.85,3],zenith:[.2,.2,.78],horizon:[.72,.34,.74],glow:[.45,.14,.32],cloud:[1.1,.62,.95],clouds:.45,fog:[.72,.34,.74],haze:1,stars:0,ambient:1.2,exposure:1,lights:1.5,shadow_tint:[.975,.965,1.075],high_tint:[1.045,.975,1.015],sun_size:.065,leaf_light:.4,pixel_filter:.34,water_depth:1.6,water_body:1.1,haze_max:.22,blur_limit:48e-5,bloom_scale:1.6,backdrop:`studio_dark`,cutout:!0,pitch:14,aspect:1.7777777777777777,grain:.2},frosty_night:{sun_elev:34,sun_off:44,sun:[2.1,2.55,3.6],zenith:[.03,.08,.24],horizon:[.22,.38,.64],glow:[.12,.2,.36],cloud:[.3,.42,.62],clouds:.45,fog:[.22,.38,.64],haze:1,stars:0,ambient:1.35,exposure:.88,lights:2.8,shadow_tint:[.94,.99,1.1],high_tint:[1.04,1,.96],sun_size:.065,leaf_light:.4,pixel_filter:.34,water_depth:1.6,water_body:1.1,haze_max:.14,blur_limit:48e-5,bloom_scale:1.8,backdrop:`studio_dark`,cutout:!0,pitch:15,aspect:1.7777777777777777,grain:.2}},renamed:{cinematic:`showcase`,vibrant:`showcase_light`,warm_evening:`cloud_golden`,moonlit:`frosty_night`,winter:`frosty_night`,god_rays:`showcase_hero`,golden:`cloud_golden`,sunset:`cloud_golden`,sunrise:`cloud_golden`,autumn:`cloud_golden`,day:`showcase_light`,high_noon:`showcase_light`,tropical:`showcase_light`,overcast:`showcase`,honey:`showcase`,storm:`showcase`,rainy_day:`showcase`,night:`frosty_night`,blue_hour:`frosty_night`,neon_night:`frosty_night`,silver_moon:`frosty_night`,snow_day:`frosty_night`,foggy_morning:`showcase_hero`,skyblock:`showcase_light`,sakura:`showcase_light`,sakura_dusk:`showcase_light`,cloud_day:`showcase_light`,cloud_dawn:`showcase_light`,storm_pond:`showcase`,sunset_isle:`cloud_golden`,nether:`cloud_golden`,ember_isle:`cloud_golden`,sky_kingdom:`cloud_golden`,galaxy:`fantasy`,synthwave:`fantasy`,cloud_dusk:`fantasy`,cloud_moon:`frosty_night`,aurora_isle:`frosty_night`,deep_space:`frosty_night`,ice_world:`frosty_night`},quality:{draft:[960,16],normal:[1920,80],high:[2560,220]},previews:{Fast:[480,8],Balanced:[720,16],Sharp:[960,32]},defaults:{preset:`showcase`,quality:`normal`,width:null,height:null,samples:null,aspect:null,yaw:35,pitch:null,fov:36,zoom:1,dof:1,fog:1,exposure:1,bloom:1,grain:null,sun_angle:null,sun_height:null,pan_x:0,pan_y:0,roll:0,sink_mode:`off`,sink:0,background_mode:`preset`,background_image:``,background_color:`#1c6faf`,background_x:.5,background_y:.5,background_size:1,background_light:.5,cutout:null,device:`auto`,engine:`bup`,blender_preview:!1,soft_edges:!0,fog3d:null,clouds3d:null,clouds_folder:``,floor:null,floor_shine:.5,look:{}},brand:{defaults:{enabled:!1,logo:``,studio_name:``,logo_corner:`top-left`,logo_size:.17,accent:!0,accent_color:`#e962b8`,border:!1,top_text:`FREE`,title:`{name}`,top_style:`emerald`,title_style:`sakura`,top_colors:[`#ffffff`,`#ffb02e`],title_colors:[`#ffffff`,`#5aa9ff`],lettering:`gem`,top_texture:`none`,title_texture:`none`,texture_tint:!1,position:`bottom`,title_size:.62,top_scale:.95,margin:.04,shade:0,pop:0,font:``,caps:!1,glow:0,glow_color:`#ffffff`,layers:[],badge:!1,badge_text:`Axiom Blueprints Available`,badge_corner:`top-right`,badge_size:.3,behind:!1,behind_text:`{name}`,behind_font:`League Gothic`,behind_color:`#ffffff`,behind_opacity:.85,behind_fade:.6,behind_size:.62,behind_stretch:1.3,behind_spacing:.04,behind_x:.5,behind_y:.3,behind_small_caps:!0,behind_glow:0,behind_glow_color:`#ffffff`},layer:{path:``,name:``,enabled:!0,mode:`place`,x:.5,y:.5,size:.3,rotation:0,flip:!1,opacity:1,blend:`normal`,front:!1},styles:{emerald:[`#b9ffd9`,`#12b86a`,`#06603a`,`#062417`],sakura:[`#ffffff`,`#ff7cc4`,`#a8216f`,`#33071f`],gold:[`#fff6b0`,`#ffab12`,`#9c5200`,`#2e1700`],diamond:[`#e8ffff`,`#27c3e8`,`#0d6788`,`#042430`],ruby:[`#ffc2c2`,`#e8203c`,`#7c0a20`,`#2a0208`],amethyst:[`#f1dcff`,`#9b52f0`,`#4c1c93`,`#18072f`],snow:[`#ffffff`,`#c8d8ee`,`#667a9c`,`#141c2c`],steel:[`#ffffff`,`#c3cad8`,`#46527a`,`#101222`],honey:[`#fff57d`,`#f7a51b`,`#963516`,`#260b04`],frost:[`#ffffff`,`#a4e4ff`,`#23599c`,`#061030`],candy:[`#fff0fb`,`#ff4fb0`,`#5b2bd0`,`#190a3a`],lime:[`#f4ffb0`,`#74e01c`,`#1f6e12`,`#0a2105`],lava:[`#ffef7a`,`#ff4a12`,`#8c1004`,`#220200`],royal:[`#c9dcff`,`#3c6bf0`,`#16248a`,`#050a2c`],ink:[`#ffffff`,`#f1f3f7`,`#2a2e38`,`#0b0d12`]},fonts:{"Lilita One":`LilitaOne-Regular.ttf`,"Luckiest Guy":`LuckiestGuy-Regular.ttf`,"Titan One":`TitanOne-Regular.ttf`,Bangers:`Bangers-Regular.ttf`,Anton:`Anton-Regular.ttf`,"Bebas Neue":`BebasNeue-Regular.ttf`,"Russo One":`RussoOne-Regular.ttf`,"Black Ops One":`BlackOpsOne-Regular.ttf`,Bungee:`Bungee-Regular.ttf`,Righteous:`Righteous-Regular.ttf`,"Press Start 2P":`PressStart2P-Regular.ttf`,"Cinzel Decorative":`CinzelDecorative-Bold.ttf`,MedievalSharp:`MedievalSharp.ttf`,Creepster:`Creepster-Regular.ttf`,Arimo:`Arimo-Bold.ttf`,"League Gothic":`LeagueGothic-Regular.ttf`,"Playfair Display":`PlayfairDisplay-Bold.ttf`,"Mountains of Christmas":`MountainsofChristmas-Bold.ttf`},letterings:[`gem`,`chunky`,`title`],textures:/* @__PURE__ */ `white_wool.snow.quartz_block_side.iron_block.gold_block.diamond_block.emerald_block.redstone_block.lapis_block.netherite_block.amethyst_block.prismarine.dark_prismarine.stone.cobblestone.stone_bricks.cracked_stone_bricks.mossy_stone_bricks.deepslate_bricks.bricks.nether_bricks.blackstone.obsidian.end_stone.sandstone.oak_planks.spruce_planks.dark_oak_planks.cherry_planks.crimson_planks.warped_planks.oak_log.honeycomb_block.magma.blue_ice.netherrack`.split(`.`),styleKeys:[`accent`,`accent_color`,`border`,`lettering`,`top_style`,`title_style`,`top_colors`,`title_colors`,`position`,`title_size`,`top_scale`,`margin`,`shade`,`pop`,`font`,`caps`,`top_texture`,`title_texture`,`texture_tint`,`glow`,`glow_color`],blends:[`normal`,`screen`,`multiply`,`add`,`overlay`,`soft_light`]},blockfont:{A:[`.####.`,`##..##`,`##..##`,`######`,`##..##`,`##..##`,`##..##`],B:[`#####.`,`##..##`,`##..##`,`#####.`,`##..##`,`##..##`,`#####.`],C:[`.#####`,`##....`,`##....`,`##....`,`##....`,`##....`,`.#####`],D:[`####..`,`##.##.`,`##..##`,`##..##`,`##..##`,`##.##.`,`####..`],E:[`######`,`##....`,`##....`,`#####.`,`##....`,`##....`,`######`],F:[`######`,`##....`,`##....`,`#####.`,`##....`,`##....`,`##....`],G:[`.#####`,`##....`,`##....`,`##.###`,`##..##`,`##..##`,`.####.`],H:[`##..##`,`##..##`,`##..##`,`######`,`##..##`,`##..##`,`##..##`],I:[`####`,`.##.`,`.##.`,`.##.`,`.##.`,`.##.`,`####`],J:[`..####`,`....##`,`....##`,`....##`,`##..##`,`##..##`,`.####.`],K:[`##..##`,`##.##.`,`####..`,`###...`,`####..`,`##.##.`,`##..##`],L:[`##....`,`##....`,`##....`,`##....`,`##....`,`##....`,`######`],M:[`##...##`,`###.###`,`#######`,`##.#.##`,`##...##`,`##...##`,`##...##`],N:[`##..##`,`###.##`,`###.##`,`######`,`##.###`,`##.###`,`##..##`],O:[`.####.`,`##..##`,`##..##`,`##..##`,`##..##`,`##..##`,`.####.`],P:[`#####.`,`##..##`,`##..##`,`#####.`,`##....`,`##....`,`##....`],Q:[`.####.`,`##..##`,`##..##`,`##..##`,`##.###`,`##.##.`,`.###.#`],R:[`#####.`,`##..##`,`##..##`,`#####.`,`####..`,`##.##.`,`##..##`],S:[`.#####`,`##....`,`##....`,`.####.`,`....##`,`....##`,`#####.`],T:[`######`,`..##..`,`..##..`,`..##..`,`..##..`,`..##..`,`..##..`],U:[`##..##`,`##..##`,`##..##`,`##..##`,`##..##`,`##..##`,`.####.`],V:[`##..##`,`##..##`,`##..##`,`##..##`,`##..##`,`.####.`,`..##..`],W:[`##...##`,`##...##`,`##...##`,`##.#.##`,`#######`,`###.###`,`##...##`],X:[`##..##`,`##..##`,`.####.`,`..##..`,`.####.`,`##..##`,`##..##`],Y:[`##..##`,`##..##`,`##..##`,`.####.`,`..##..`,`..##..`,`..##..`],Z:[`######`,`....##`,`...##.`,`..##..`,`.##...`,`##....`,`######`],0:[`.####.`,`##..##`,`##.###`,`######`,`###.##`,`##..##`,`.####.`],1:[`.##.`,`###.`,`.##.`,`.##.`,`.##.`,`.##.`,`####`],2:[`.####.`,`##..##`,`....##`,`...##.`,`..##..`,`.##...`,`######`],3:[`#####.`,`....##`,`....##`,`.####.`,`....##`,`....##`,`#####.`],4:[`...###`,`..####`,`.##.##`,`##..##`,`######`,`....##`,`....##`],5:[`######`,`##....`,`#####.`,`....##`,`....##`,`##..##`,`.####.`],6:[`.####.`,`##....`,`##....`,`#####.`,`##..##`,`##..##`,`.####.`],7:[`######`,`....##`,`...##.`,`..##..`,`..##..`,`..##..`,`..##..`],8:[`.####.`,`##..##`,`##..##`,`.####.`,`##..##`,`##..##`,`.####.`],9:[`.####.`,`##..##`,`##..##`,`.#####`,`....##`,`....##`,`.####.`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`],"!":[`##`,`##`,`##`,`##`,`##`,`..`,`##`],"?":[`.####.`,`##..##`,`....##`,`...##.`,`..##..`,`......`,`..##..`],".":[`..`,`..`,`..`,`..`,`..`,`##`,`##`],",":[`..`,`..`,`..`,`..`,`##`,`##`,`#.`],":":[`..`,`##`,`##`,`..`,`##`,`##`,`..`],"'":[`##`,`##`,`#.`,`..`,`..`,`..`,`..`],"-":[`....`,`....`,`....`,`####`,`....`,`....`,`....`],"+":[`......`,`..##..`,`..##..`,`######`,`..##..`,`..##..`,`......`],"&":[`.###..`,`##.##.`,`##.##.`,`.###..`,`##.###`,`##.##.`,`.###.#`],"#":[`.#..#.`,`######`,`.#..#.`,`.#..#.`,`.#..#.`,`######`,`.#..#.`],"/":[`....##`,`....##`,`...##.`,`..##..`,`.##...`,`##....`,`##....`],"(":[`.##`,`##.`,`##.`,`##.`,`##.`,`##.`,`.##`],")":[`##.`,`.##`,`.##`,`.##`,`.##`,`.##`,`##.`]},titlefont:{A:[`.########.`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`],B:[`#########.`,`#########.`,`#########.`,`####..####`,`####..####`,`#########.`,`#########.`,`####..####`,`####..####`,`#########.`,`#########.`,`#########.`],C:[`##########`,`##########`,`##########`,`####......`,`####......`,`####......`,`####......`,`####......`,`####......`,`##########`,`##########`,`##########`],D:[`#########.`,`#########.`,`#########.`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`#########.`,`#########.`,`#########.`],E:[`##########`,`##########`,`##########`,`####......`,`####......`,`########..`,`########..`,`####......`,`####......`,`##########`,`##########`,`##########`],F:[`##########`,`##########`,`##########`,`####......`,`####......`,`########..`,`########..`,`####......`,`####......`,`####......`,`####......`,`####......`],G:[`##########`,`##########`,`##########`,`####......`,`####......`,`####.#####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`],H:[`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`,`####..####`,`####..####`,`####..####`,`####..####`],I:[`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`],J:[`......####`,`......####`,`......####`,`......####`,`......####`,`......####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`],K:[`####..####`,`####..####`,`####..####`,`####.####.`,`####.####.`,`########..`,`########..`,`####.####.`,`####.####.`,`####..####`,`####..####`,`####..####`],L:[`####......`,`####......`,`####......`,`####......`,`####......`,`####......`,`####......`,`####......`,`####......`,`##########`,`##########`,`##########`],M:[`####....####`,`####....####`,`#####..#####`,`#####..#####`,`############`,`############`,`############`,`####.##.####`,`####.##.####`,`####.##.####`,`####.##.####`,`####.##.####`],N:[`#####..####`,`#####..####`,`######.####`,`######.####`,`###########`,`###########`,`###########`,`####.######`,`####.######`,`####..#####`,`####..#####`,`####..#####`],O:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`],P:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`##########`,`####......`,`####......`,`####......`,`####......`],Q:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`,`......####`],R:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`#########.`,`#########.`,`########..`,`########..`,`####..####`,`####..####`,`####..####`],S:[`##########`,`##########`,`##########`,`####......`,`####......`,`##########`,`##########`,`......####`,`......####`,`##########`,`##########`,`##########`],T:[`##########`,`##########`,`##########`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`],U:[`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`],V:[`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`.########.`,`.########.`,`..######..`,`..######..`,`..######..`],W:[`####.##.####`,`####.##.####`,`####.##.####`,`####.##.####`,`####.##.####`,`############`,`############`,`############`,`#####..#####`,`#####..#####`,`####....####`,`####....####`],X:[`####..####`,`####..####`,`####..####`,`####..####`,`.########.`,`..######..`,`..######..`,`.########.`,`####..####`,`####..####`,`####..####`,`####..####`],Y:[`####..####`,`####..####`,`####..####`,`####..####`,`.########.`,`.########.`,`.########.`,`...####...`,`...####...`,`...####...`,`...####...`,`...####...`],Z:[`##########`,`##########`,`##########`,`.....#####`,`.....#####`,`...#####..`,`...#####..`,`#####.....`,`#####.....`,`##########`,`##########`,`##########`],0:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`],1:[`######..`,`######..`,`######..`,`..####..`,`..####..`,`..####..`,`..####..`,`..####..`,`..####..`,`########`,`########`,`########`],2:[`##########`,`##########`,`##########`,`......####`,`......####`,`##########`,`##########`,`####......`,`####......`,`##########`,`##########`,`##########`],3:[`##########`,`##########`,`##########`,`......####`,`......####`,`..########`,`..########`,`......####`,`......####`,`##########`,`##########`,`##########`],4:[`####..####`,`####..####`,`####..####`,`####..####`,`####..####`,`##########`,`##########`,`##########`,`......####`,`......####`,`......####`,`......####`],5:[`##########`,`##########`,`##########`,`####......`,`####......`,`##########`,`##########`,`......####`,`......####`,`##########`,`##########`,`##########`],6:[`##########`,`##########`,`##########`,`####......`,`####......`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`##########`],7:[`##########`,`##########`,`##########`,`......####`,`......####`,`......####`,`......####`,`......####`,`......####`,`......####`,`......####`,`......####`],8:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`##########`],9:[`##########`,`##########`,`##########`,`####..####`,`####..####`,`##########`,`##########`,`......####`,`......####`,`##########`,`##########`,`##########`]," ":[`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`],"!":[`####`,`####`,`####`,`####`,`####`,`####`,`####`,`####`,`....`,`####`,`####`,`####`],"?":[`##########`,`##########`,`##########`,`......####`,`......####`,`....######`,`....######`,`....####..`,`..........`,`....####..`,`....####..`,`....####..`],".":[`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`####`,`####`,`####`],",":[`....`,`....`,`....`,`....`,`....`,`....`,`....`,`....`,`####`,`####`,`####`,`.###`],":":[`....`,`....`,`####`,`####`,`####`,`....`,`....`,`....`,`####`,`####`,`####`,`....`],"'":[`###`,`###`,`###`,`###`,`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`],"-":[`........`,`........`,`........`,`........`,`........`,`########`,`########`,`########`,`........`,`........`,`........`,`........`],"+":[`..........`,`..........`,`...####...`,`...####...`,`...####...`,`##########`,`##########`,`##########`,`...####...`,`...####...`,`...####...`,`..........`],"&":[`########..`,`########..`,`########..`,`####.###..`,`####.###..`,`.#######..`,`.#######..`,`####.#####`,`####.#####`,`##########`,`##########`,`##########`],"/":[`....####`,`....####`,`....####`,`....####`,`..####..`,`..####..`,`..####..`,`..####..`,`####....`,`####....`,`####....`,`####....`],"(":[`..####`,`..####`,`####..`,`####..`,`####..`,`####..`,`####..`,`####..`,`####..`,`####..`,`..####`,`..####`],")":[`####..`,`####..`,`..####`,`..####`,`..####`,`..####`,`..####`,`..####`,`..####`,`..####`,`####..`,`####..`]},plants:/* @__PURE__ */ `allium.azure_bluet.blue_orchid.bush.cave_vines.cave_vines_plant.cornflower.dandelion.dead_bush.fern.firefly_bush.glow_lichen.hanging_roots.kelp.kelp_plant.large_fern.leaf_litter.lilac.lily_of_the_valley.oxeye_daisy.peony.pink_petals.poppy.rose_bush.seagrass.short_dry_grass.short_grass.sugar_cane.sunflower.sweet_berry_bush.tall_dry_grass.tall_grass.tall_seagrass.twisting_vines.twisting_vines_plant.vine.weeping_vines.weeping_vines_plant.wildflowers`.split(`.`),soil:[`clay`,`coarse_dirt`,`crimson_nylium`,`dirt`,`dirt_path`,`end_stone`,`farmland`,`grass_block`,`gravel`,`moss_block`,`mud`,`mycelium`,`pale_moss_block`,`podzol`,`powder_snow`,`red_sand`,`rooted_dirt`,`sand`,`snow_block`,`soul_sand`,`soul_soil`,`warped_nylium`],rock:[`andesite`,`basalt`,`bedrock`,`blackstone`,`blue_ice`,`calcite`,`cobblestone`,`deepslate`,`diorite`,`dripstone_block`,`granite`,`ice`,`mossy_cobblestone`,`netherrack`,`packed_ice`,`red_sandstone`,`sandstone`,`stone`,`terracotta`,`tuff`,`water`],finishes:[[`^(gold|iron|netherite|raw_)\\w*block$|^(iron|gold|copper)_(bars|door|trapdoor)|anvil|chain|cauldron|hopper|lantern$|_rail$`,[.38,.85]],[`copper(?!_ore)`,[.45,.7]],[`^(diamond|emerald|lapis|amethyst)_block|glazed|^(packed|blue)_ice|quartz|^polished_|obsidian|sea_lantern|prismarine`,[.32,0]],[`concrete$|smooth_|deepslate_tiles|purpur`,[.5,0]],[`wool|carpet|moss|dirt|grass|sand$|gravel|snow|hay|_leaves`,[.95,0]],[`planks|_log|_wood|stripped`,[.7,0]]],tiles:{"grass-top":`grass_block_top`,"grass-side":`grass_block_side`,"dirt-side":`dirt`,"stone-side":`stone`,"gem-side":`emerald_ore`,"planks-side":`oak_planks`,"log-top":`oak_log_top`,"log-side":`oak_log`},colours:{dyes:[[`light_blue`,[58,175,217]],[`light_gray`,[142,142,134]],[`white`,[233,236,236]],[`orange`,[240,118,19]],[`magenta`,[189,68,179]],[`yellow`,[248,197,39]],[`lime`,[112,185,25]],[`pink`,[237,141,172]],[`gray`,[62,68,71]],[`cyan`,[21,137,145]],[`purple`,[121,42,172]],[`blue`,[53,57,157]],[`brown`,[114,71,40]],[`green`,[84,109,27]],[`red`,[160,39,34]],[`black`,[20,21,25]]],woods:[[`dark_oak`,[[60,46,26],[66,43,20],[45,95,30]]],[`pale_oak`,[[110,95,92],[228,218,213],[150,160,140]]],[`mangrove`,[[84,66,36],[117,54,48],[70,130,50]]],[`cherry`,[[54,33,44],[226,178,172],[232,177,200]]],[`spruce`,[[58,37,16],[114,84,48],[60,100,65]]],[`birch`,[[216,215,210],[192,175,121],[110,150,70]]],[`jungle`,[[85,67,25],[160,115,81],[50,135,25]]],[`acacia`,[[103,96,86],[168,90,50],[80,135,40]]],[`bamboo`,[[120,140,50],[193,173,81],[80,135,40]]],[`crimson`,[[110,40,60],[101,48,70],[150,30,40]]],[`warped`,[[40,100,95],[43,104,99],[20,120,110]]],[`azalea`,[[109,85,50],[162,130,78],[95,125,50]]],[`oak`,[[109,85,50],[162,130,78],[60,120,40]]]],dyed:[`wool`,`concrete_powder`,`concrete`,`terracotta`,`glass`,`carpet`,`bed`,`banner`,`candle`,`shulker`],materials:[[`grass_block`,[121,98,62],[110,170,65]],[`podzol`,[95,70,40],[91,63,24]],[`mycelium`,[110,90,85],[111,99,105]],[`dirt_path`,[125,100,60],[148,122,65]],[`farmland`,[125,85,55],[110,70,45]],[`rooted_dirt`,[144,103,76],null],[`coarse_dirt`,[119,85,59],null],[`dirt`,[134,96,67],null],[`water`,[63,118,228],null],[`lava`,[207,92,15],null],[`magma`,[150,60,20],null],[`red_sandstone`,[186,99,29],null],[`sandstone`,[216,203,155],null],[`red_sand`,[190,102,33],null],[`soul_sand`,[81,62,50],null],[`soul_soil`,[75,57,46],null],[`sand`,[219,207,163],null],[`gravel`,[131,127,126],null],[`snow`,[249,254,254],null],[`packed_ice`,[141,180,250],null],[`blue_ice`,[116,167,253],null],[`ice`,[145,183,253],null],[`clay`,[160,166,179],null],[`mossy_cobblestone`,[110,127,110],null],[`mossy_stone_brick`,[115,121,105],null],[`moss`,[89,109,45],null],[`mud_brick`,[137,104,79],null],[`mud`,[60,57,60],null],[`nether_brick`,[44,22,26],null],[`deepslate`,[75,75,80],null],[`tuff`,[108,109,102],null],[`calcite`,[223,224,220],null],[`blackstone`,[42,36,41],null],[`basalt`,[80,82,90],null],[`obsidian`,[15,10,24],null],[`bedrock`,[85,85,85],null],[`netherrack`,[97,38,38],null],[`end_stone`,[219,222,158],null],[`quartz`,[235,229,222],null],[`prismarine`,[99,171,158],null],[`purpur`,[169,125,169],null],[`amethyst`,[133,97,191],null],[`diorite`,[188,188,188],null],[`andesite`,[136,136,136],null],[`granite`,[149,103,86],null],[`cobblestone`,[127,127,127],null],[`stone_brick`,[122,121,122],null],[`stone`,[125,125,125],null],[`brick`,[150,97,83],null],[`exposed_copper`,[161,125,103],null],[`weathered_copper`,[108,153,110],null],[`oxidized_copper`,[82,162,132],null],[`copper`,[192,107,80],null],[`iron`,[200,200,200],null],[`gold`,[246,208,61],null],[`diamond`,[98,219,214],null],[`emerald`,[42,203,87],null],[`coal`,[30,30,30],null],[`lapis`,[31,67,140],null],[`redstone`,[171,14,4],null],[`glowstone`,[200,150,90],null],[`shroomlight`,[240,144,70],null],[`sea_lantern`,[172,199,190],null],[`bookshelf`,[116,89,56],[162,130,78]],[`hay`,[166,139,12],[180,150,20]],[`melon`,[111,145,31],null],[`pumpkin`,[198,118,24],null],[`slime`,[111,192,91],null],[`honey`,[251,185,52],null],[`sponge`,[195,192,74],null],[`bone`,[225,221,200],null],[`crafting_table`,[130,90,50],[170,130,80]],[`furnace`,[110,110,110],null],[`barrel`,[120,90,50],null],[`chest`,[150,105,40],null],[`composter`,[110,80,45],null],[`campfire`,[90,60,30],null],[`cake`,[240,230,220],null],[`tnt`,[200,60,50],null],[`lantern`,[230,170,80],null]],skip:[`air`,`barrier`,`bubble_column`,`cave_air`,`chain`,`fern`,`grass`,`ladder`,`large_fern`,`light`,`short_grass`,`structure_void`,`tall_grass`,`vine`,`void_air`],skipTokens:/* @__PURE__ */ `allium.banner.bars.beetroots.bluet.bud.bush.button.campfire.candle.carrots.chain.cluster.cobweb.cornflower.dandelion.dripleaf.fan.fire.flower.flowers.head.kelp.lever.lilac.lily.litter.orchid.oxeye.peony.pickle.poppy.pot.potatoes.potted.pressure.rail.roots.rose.sapling.seagrass.sign.skull.sprouts.stage.sunflower.torch.torchflower.tripwire.tulip.vines.wheat.wildflowers.wire`.split(`.`),translucent:[[`water`,.62],[`glass`,.35],[`ice`,.55],[`slime`,.6],[`honey`,.6]],leafTints:{birch:[128,167,85],spruce:[97,153,97]},tintedLeaves:[`oak`,`jungle`,`acacia`,`dark_oak`,`mangrove`],alias:{chest:`oak_planks`,trapped_chest:`oak_planks`,ender_chest:`obsidian`,snow_block:`snow`,magma_block:`magma`,dried_kelp_block:`dried_kelp_side`,smooth_sandstone:`sandstone_top`,smooth_red_sandstone:`red_sandstone_top`,smooth_quartz:`quartz_block_bottom`,petrified_oak:`oak_planks`,bookshelf:`bookshelf`,grass_path:`dirt_path_top`,water:`water_still`,lava:`lava_still`,carved_pumpkin:`pumpkin_side`,jack_o_lantern:`pumpkin_side`,bed:`white_wool`},suffixes:[`fence_gate`,`pressure_plate`,`stairs`,`slab`,`wall`,`fence`,`button`,`pane`,`carpet`,`bed`],dirtyBottom:[`dirt_path_top`,`mycelium_top`,`podzol_top`],grassy:[`bush`,`fern`,`grass`,`large_fern`,`lily_pad`,`short_grass`,`sugar_cane`,`tall_grass`,`vine`]}},ef=/* #__PURE__ */ Object.assign({"../../../assets/fonts/Anton-Regular.ttf":au,"../../../assets/fonts/Arimo-Bold.ttf":ou,"../../../assets/fonts/Bangers-Regular.ttf":su,"../../../assets/fonts/BebasNeue-Regular.ttf":cu,"../../../assets/fonts/BlackOpsOne-Regular.ttf":lu,"../../../assets/fonts/Bungee-Regular.ttf":uu,"../../../assets/fonts/CinzelDecorative-Bold.ttf":du,"../../../assets/fonts/Creepster-Regular.ttf":ed,"../../../assets/fonts/LeagueGothic-Regular.ttf":td,"../../../assets/fonts/LilitaOne-Regular.ttf":nd,"../../../assets/fonts/LuckiestGuy-Regular.ttf":rd,"../../../assets/fonts/MedievalSharp.ttf":id,"../../../assets/fonts/MountainsofChristmas-Bold.ttf":ad,"../../../assets/fonts/PlayfairDisplay-Bold.ttf":od,"../../../assets/fonts/PressStart2P-Regular.ttf":sd,"../../../assets/fonts/Righteous-Regular.ttf":cd,"../../../assets/fonts/RussoOne-Regular.ttf":ld,"../../../assets/fonts/TitanOne-Regular.ttf":ud}),{defaults:tf,layer:nf,styles:rf,fonts:af,textures:of,blends:sf,styleKeys:cf}=Y.brand,lf=[`top-left`,`top-right`,`bottom-left`,`bottom-right`];function uf(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t&&typeof t==`object`?t:{})){let t=n[e];t!==void 0&&(e===`layers`?n[e]=Array.isArray(r)?r.slice(0,8).map(df):[]:Array.isArray(t)?Array.isArray(r)&&r.length===2&&r.every(e=>typeof e==`string`)&&(n[e]=[...r]):typeof t==`number`?r!==null&&r!==``&&Number.isFinite(Number(r))&&(n[e]=Number(r)):typeof t==`boolean`?n[e]=!!r:typeof r==typeof t&&(n[e]=r))}return n}function df(e){let t=uf(nf,e);return sf.includes(t.blend)||(t.blend=`normal`),t.mode!==`fill`&&(t.mode=`place`),t.opacity=x(t.opacity,0,1),t.size=x(t.size,.01,3),t}const ep=e=>uf(tf,e),tp=e=>e.layers.filter(e=>e.enabled&&e.path),np=e=>!!e.behind&&!!String(e.behind_text).trim(),X=(e,t)=>e[t],Z=(e,t)=>e[t];function rp(e){if(!/^#[0-9a-f]{6}/i.test(e))throw Error(`Bad colour: '${e}'`);return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}const ip=(e,t,n=0)=>e.map(e=>e*t+n);function ap(e,t){let n=Z(e,`${t}_style`);if(n===`custom`){let[n,r]=e[`${t}_colors`].map(rp);return[n,r,ip(r,.5),ip(r,.16)]}return(rf[n]??rf.snow).map(rp)}async function op(e){let t=await createImageBitmap(e),n=new OffscreenCanvas(t.width,t.height),r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),t.close(),new b(n.width,n.height,r.getImageData(0,0,n.width,n.height).data)}const sp=/* @__PURE__ */ new Map;async function cp(e,t){let n={pictures:/* @__PURE__ */ new Map,family:/* @__PURE__ */ new Map,source:t.source,tiles:/* @__PURE__ */ new Map},r=async(e,r)=>{try{n.pictures.set(e,await op(await t.open(e)))}catch{throw Error(`${r}: can't open the picture`)}},i=[Z(e,`font`),np(e)?Z(e,`behind_font`)||`League Gothic`:``,e.badge?`Press Start 2P`:``].filter(Boolean);return await Promise.all([...i.map(async e=>n.family.set(e,await function(e,t){let n=sp.get(e);return n||(n=(async()=>{let n=`bup-font-${sp.size}`,r=af[e],i=r&&ef[`../../../assets/fonts/${r}`],a=await(await(i?fetch(i):t.open(e))).arrayBuffer(),o=new FontFace(n,a);return(globalThis.fonts??document.fonts).add(await o.load()),n})().catch(t=>{throw sp.delete(e),Error(`Can't open the font '${e.split(`/`).pop()}': ${t instanceof Error?t.message:t}`)}),sp.set(e,n)),n}(e,t))),...Z(e,`logo`)?[r(Z(e,`logo`),`Logo`)]:[],...tp(e).map(e=>r(e.path,`Overlay '${e.name||e.path.split(`/`).pop()}'`)),...e.badge?[fetch(dd).then(e=>e.blob()).then(op).then(e=>n.pictures.set(`axiom`,e.trimmed()))]:[]]),n}function lp(e,t,n){let r=new OffscreenCanvas(4,4).getContext(`2d`),i=`${t}px "${n}"`;r.font=i;let a=r.measureText(e),o=Math.ceil(a.actualBoundingBoxLeft)+2,s=Math.ceil(a.actualBoundingBoxAscent)+2,c=o+Math.ceil(a.actualBoundingBoxRight)+4,l=s+Math.ceil(a.actualBoundingBoxDescent)+4,u=new OffscreenCanvas(Math.max(c,1),Math.max(l,1)),d=u.getContext(`2d`,{willReadFrequently:!0});d.font=i,d.fillText(e,o,s);let f=new b(u.width,u.height,d.getImageData(0,0,u.width,u.height).data).alpha(),p=f.box();return p?f.crop(p):new y(1,1)}function up(e,t,n,r){if(n)return lp(e,Math.max(Math.trunc(t*1.35),8),n);let i=r===`title`,a=i?Y.titlefont:Y.blockfont,o=i?12:7,s=[...e.toUpperCase()],c=[...new Set(s.filter(e=>!a[e]))].sort();if(c.length)throw Error(`The block letters don't include ${c.join(` `)}. Change the text or pick a different font.`);let l=i?2:1,u=Math.max(Math.round(t/o),1),d=new y(Math.max(s.reduce((e,t)=>e+a[t][0].length+l,0)-l,1)*u,o*u),f=0;for(let e of s){let t=a[e];t.forEach((e,t)=>[...e].forEach((e,n)=>{e===`#`&&d.rect((f+n)*u,t*u,u,u)})),f+=t[0].length+l}return d}const dp=(e,t,n,r)=>new y(...e).paste(t,n,r),em=(e,t)=>new y(e.w,e.h).paste(e,0,t).blur(t).times(.6);function tm(e,t,n,r,[i,a],o,s,c,l,u,d){let f=new b(e,t),p=S(u),m=Math.floor(e/c)+2,h=Array.from({length:(Math.floor(t/c)+2)*m},p),g=l?c-n%c:0;for(let l=0,u=0;l<t;l++){let p=x((x((l-n)/Math.max(r-1,1),0,1)-o)/s,0,1);for(let n=0;n<e;n++,u+=4){let[r,o]=d(h[Math.floor((l+g)%(t+c)/c)*m+Math.floor((n+g)%(e+c)/c)]);for(let e=0;e<3;e++){let t=Math.max((i[e]*(1-p)+a[e]*p)*r,0);f.data[u+e]=Math.trunc(Math.min(t+(255-t)*o,255))}f.data[u+3]=255}}return f}function nm(e,t,n,r,i){let a=r.font?i.family.get(r.font):``,o=up(e,72,a,r.kind),s=Math.max(Math.min(t,n/(o.w/o.h+.25)),7),c=r.kind===`chunky`?function(e,t,n,r,i){let[a,o,s,c]=n,l=up(e,t,r,`chunky`),{w:u,h:d}=l,f=Math.max(Math.trunc(d*.22),3),p=Math.max(Math.trunc(d*.065),2),m=Math.max(Math.trunc(d*.08),2),h=p+m*3,g=Math.min(f*.9,u*.04),_=[u+2*h,d+f+2*h],v=dp(_,l,h,h),y=v.copy(),x=v.copy();for(let e=1;e<=f;e++){let t=Math.max(Math.round(u-g*e/f),1),n=l.nearest(t,d),r=h+Math.floor((u-t)/2);x.paste(n,r,h+e,!0),e<=f*.6&&y.paste(n,r,h+e,!0)}let S=x.grow(p),C=new b(..._);C.paint([0,0,0],em(S,m)).paint(c,S).paint(ip(s,.62),x).paint(s,y).paint(c,v.grow(Math.max(Math.trunc(d*.018),1))),C.over(tm(..._,h,d,n,.25,.7,Math.max(Math.floor(d/7),1),!1,i,e=>[.965+.06*e,0]).setAlpha(v));let w=Math.max(Math.trunc(d*.045),1);for(let[e,t,n,r]of[[0,w,ip(a,.25,191),.9],[w,0,ip(a,.5,127),.45],[0,-w,ip(o,.68),.85]])C.paint(n,v.copy().minus(dp(_,v,e,t)).times(r));return C.trimmed()}(e,s,r.style,a,r.seed):r.kind===`title`?function(e,t,n,r,i,a,o,s){let[c,l,,u]=n,d=up(e,t*2,r,`title`),{w:f,h:p}=d,m=Math.max(Math.floor(p/24),1),h=Math.floor(p/m)+1,g=Math.floor(f/m)+1,_=of.includes(a)?function(e,t){let n=e.tiles.get(t);if(n===void 0){n=null;try{let r=e.source?.read(`assets/minecraft/textures/block/${t}.png`);if(r){let e=ea(r);n=e.crop([0,0,e.w,Math.min(e.w,e.h)])}}catch{}e.tiles.set(t,n)}return n}(s,a):null,v=_?Math.max(Math.floor(_.h/16),1):1,C=_?Math.ceil(_.w/v):1,w=_?Math.ceil(_.h/v):1,T=S(i),E=(e,t)=>{let n=(t%w*v*_.w+e%C*v)*4;return[_.data[n],_.data[n+1],_.data[n+2]]},D=0;if(_){for(let e=0;e<w;e++)for(let t=0;t<C;t++)D+=E(t,e).reduce((e,t)=>e+t,0)/3;D/=w*C}let O=new b(g,h);for(let e=0,t=0;e<h;e++){let n=x((e/Math.max(h-1,1)-.1)/.8,0,1);for(let r=0;r<g;r++,t+=4){let i=c.map((e,t)=>e*(1-n)+l[t]*n),a=_&&E(r,e),s=a?x(1+((a[0]+a[1]+a[2])/3/Math.max(D,1)-1)*.8,.35,1.5):.94+.1*T();for(let e=0;e<3;e++)O.data[t+e]=Math.trunc(x(a&&!o?a[e]*(1.1-.16*n):i[e]*s,0,255));O.data[t+3]=255}}let k=O.nearest(g*m,h*m).crop([0,0,f,p]),A=k.copy().setAlpha(d),j=Math.max(Math.trunc(p*.3),4),M=Math.max(Math.trunc(p*.075),2),ee=Math.min(j*1.1,f*.07),N=M*2,P=[f+2*N,p+j+2*N],F=new y(...P),I=new b(...P),L=Math.max(Math.floor(j/48),1);for(let e=j;;e=Math.max(e-L,0)){let t=Math.max(Math.round(f-ee*e/j),1),n=N+Math.floor((f-t)/2),r=d.nearest(t,p);if(F.paste(r,n,N+e,!0),!e)break;let i=k.nearest(t,p),a=.3+.24*(1-e/j);for(let e=0;e<i.data.length;e+=4)for(let t=0;t<3;t++)i.data[e+t]=Math.trunc(i.data[e+t]*a);I.over(i.setAlpha(r),n,N+e)}let R=dp(P,d,N,N),z=ip(u,.25),B=new b(...P);return B.paint(z,F.grow(M)).over(I).paint(z,R.grow(Math.max(Math.floor(M/3),1))).over(A,N,N),B.paint([255,255,255],R.copy().minus(dp(P,d,N,N+Math.max(Math.floor(m/2),1))).times(.35)),B.resize(Math.max(B.w>>1,1),Math.max(B.h>>1,1)).trimmed()}(e,s,r.style,a,r.seed,r.texture??``,!!r.tint,i):function(e,t,n,r,i){let[,,a,o]=n,s=up(e,t,r,`gem`),c=s.h,l=Math.max(Math.trunc(c*.13),2),u=Math.max(Math.trunc(c*.035),1),d=Math.max(Math.trunc(c*.055),2),f=Math.max(Math.trunc(c*.09),2),p=u+d+f*3,m=[s.w+2*p,c+l+2*p],h=dp(m,s,p,p),g=new y(...m);for(let e=1;e<=l;e++)g.paste(s,p,p+e,!0);let _=h.copy().lighter(g).grow(u),v=_.grow(d),S=new b(...m);S.paint([0,0,0],em(v,f)).paint(o,v).paint([255,246,252],_).paint(a,g),S.over(tm(...m,p,c,n,.18,.72,Math.max(Math.trunc(c/14),1),!0,i,e=>[.9+.17*e,x((e-.9)*10,0,1)*.55]).setAlpha(h));let C=Math.max(Math.trunc(c*.04),1);for(let[e,t,n]of[[C,[255,255,255],.75],[-C,a,.38]])S.paint(t,h.copy().minus(dp(m,h,0,e)).times(n));return S.trimmed()}(e,s,r.style,a,r.seed);return c.w>n?c.resize(Math.trunc(n),Math.trunc(c.h*n/c.w)):c}function rm(e){let t=e.split(/\s+/);return t.slice(1).map((e,n)=>[t.slice(0,n+1).join(` `),t.slice(n+1).join(` `)]).reduce((e,t)=>Math.max(t[0].length,t[1].length)<Math.max(e[0].length,e[1].length)?t:e)}function im(e,t,n){let r=Math.max(t*.2,2),i=Math.max(Math.floor(r/8),1),a=e.resize(Math.max(Math.round(e.w/i),1),Math.max(Math.round(e.h/i),1),`box`),o=a.blur(r/i),s=a.blur(r/i/4);for(let e=0;e<o.data.length;e++)o.data[e]=Math.min((o.data[e]*1.1+s.data[e]*.6)*n,255);return o.resize(e.w,e.h,`bilinear`)}const am={normal:(e,t)=>t,multiply:(e,t)=>e*t,screen:(e,t)=>1-(1-e)*(1-t),add:(e,t)=>Math.min(e+t,1),overlay:(e,t)=>e<=.5?2*e*t:1-2*(1-e)*(1-t),soft_light:(e,t)=>t<=.5?e-(1-2*t)*e*(1-e):e+(2*t-1)*((e<=.25?((16*e-12)*e+4)*e:Math.sqrt(e))-e)};function om(e,t,n){let r=n.pictures.get(t.path),i,a;if(t.flip&&(r=r.flipped()),t.mode===`fill`){let t=Math.max(e.w/r.w,e.h/r.h);r=r.resize(r.w*t,r.h*t),i=Math.floor((e.w-r.w)/2),a=Math.floor((e.h-r.h)/2)}else{let n=Math.max(Math.trunc(e.w*t.size),2);if(r=r.resize(n,r.h*n/r.w),t.rotation){let e=t.rotation*Math.PI/180,n=Math.abs(Math.cos(e)),i=Math.abs(Math.sin(e)),a=new OffscreenCanvas(r.w,r.h),o=new OffscreenCanvas(Math.ceil(r.w*n+r.h*i),Math.ceil(r.w*i+r.h*n)),s=o.getContext(`2d`,{willReadFrequently:!0});a.getContext(`2d`).putImageData(new ImageData(r.data,r.w,r.h),0,0),s.imageSmoothingQuality=`high`,s.translate(o.width/2,o.height/2),s.rotate(e),s.drawImage(a,-r.w/2,-r.h/2),r=new b(o.width,o.height,s.getImageData(0,0,o.width,o.height).data)}i=Math.round(t.x*e.w-r.w/2),a=Math.round(t.y*e.h-r.h/2)}let o=am[t.blend]??am.normal;for(let n=Math.max(-a,0);n<r.h&&a+n<e.h;n++)for(let s=Math.max(-i,0);s<r.w&&i+s<e.w;s++){let c=(n*r.w+s)*4,l=((a+n)*e.w+i+s)*4,u=r.data[c+3]/255*t.opacity;if(!u)continue;let d=e.data[l+3]/255,f=u+d*(1-u);for(let t=0;t<3;t++){let n=r.data[c+t]/255,i=e.data[l+t]/255;e.data[l+t]=((1-u)*d*i+u*((1-d)*n+d*o(i,n)))/f*255}e.data[l+3]=f*255}}async function sm(e,t,n,r,i){let a=ep(t),o=await cp(a,i),s=e.transparent(),{w:c,h:l}=e,u=tp(a),d=rp(Z(a,`accent_color`)),f=e.copy();if(r&&np(a)){let e=function(e,t,n,r,i){let a=Z(e,`behind_text`).replaceAll(`{name}`,t).trim().toUpperCase(),o=i.family.get(Z(e,`behind_font`)||`League Gothic`),s=new y(n,r),c=new OffscreenCanvas(4,4).getContext(`2d`),l=`400px "${o}"`,u=e.behind_small_caps?`320px "${o}"`:l;c.font=l;let d=c.measureText(`H`).actualBoundingBoxAscent,f=d*x(X(e,`behind_spacing`),-.1,1),p=[...a].map((e,t,n)=>(c.font=t===0||n[t-1]===` `?l:u,{c:e,font:c.font,wide:c.measureText(e).width+f})),m=new OffscreenCanvas(Math.ceil(p.reduce((e,t)=>e+Math.max(t.wide,0),0))+440,Math.ceil(d*1.8)),h=m.getContext(`2d`,{willReadFrequently:!0}),g=100;for(let e of p)h.font=e.font,h.fillText(e.c,g,d*1.3),g+=e.wide;let _=new b(m.width,m.height,h.getImageData(0,0,m.width,m.height).data).alpha(),v=_.box();if(!v)return s;let S=_.crop(v),C=Math.max(Math.trunc(n*x(X(e,`behind_size`),.05,2)),2),w=Math.max(Math.trunc(S.h*C/S.w*x(X(e,`behind_stretch`),.3,4)),2),T=S.resize(C,w),E=x(X(e,`behind_fade`),0,1),D=x(X(e,`behind_opacity`),0,1);for(let e=0;e<w;e++){let t=(1-E*x((e/(w-1)-.15)/.85,0,1)**1.2)*D;for(let n=0;n<C;n++)T.data[e*C+n]*=t}return s.paste(T,Math.trunc(X(e,`behind_x`)*n-C/2),Math.trunc(X(e,`behind_y`)*r-w/2))}(a,n,c,l,o),t=r.resize(c,l),i=x(X(a,`behind_glow`),0,1),s=i?e.box():null,u=e=>{for(let n=0;n<e.data.length;n++)e.data[n]=e.data[n]*(255-t.data[n])/255;return e};s&&f.paint(rp(Z(a,`behind_glow_color`)),u(im(e,s[3]-s[1],i))),f.paint(rp(Z(a,`behind_color`)),u(e))}for(let e of u)e.front||om(f,e,o);let p=x(X(a,`pop`),0,1),m=x(X(a,`shade`),0,1),h=Z(a,`position`);p&&function(e,t){let n=e.data,r=1+.35*t,i=1+.1*t,a=1+.04*t,o=(e,t,n)=>.299*e+.587*t+.114*n,s=0;for(let e=0;e<n.length;e+=4){let t=o(n[e],n[e+1],n[e+2]);s+=t;for(let i=0;i<3;i++)n[e+i]=t+(n[e+i]-t)*r}s=Math.round(s*4/n.length);for(let e=0;e<n.length;e+=4)for(let t=0;t<3;t++)n[e+t]=(s+(n[e+t]-s)*i)*a;return e}(f,p),m&&!s&&(Z(a,`top_text`)+Z(a,`title`)).trim()&&function(e,t,n){let r=new y(e.w,e.h);for(let i=0;i<e.h;i++){let a=i/Math.max(e.h-1,1),o=x(t===`middle`?1-Math.abs(a-.5)/.32:((t===`top`?1-a:a)-.42)/.58,0,1);r.rect(0,i,e.w,1,Math.round(o*o*(3-2*o)*215*n))}e.paint([5,8,22],r)}(f,h,m);let g=function(e,t,n,r){let i=Math.max(Math.trunc(t*x(X(e,`logo_size`),.04,.6)),16),a=Z(e,`logo`),o=Z(e,`font`);if(a){let e=r.pictures.get(a).trimmed(),t=Math.min(i/e.w,n*.3/e.h);return e.resize(Math.trunc(e.w*t),Math.trunc(e.h*t))}let s=Z(e,`studio_name`).trim();if(!s)return null;(!o||e.caps)&&(s=s.toUpperCase());let c=[rp(`#ffffff`),rp(`#ffe3f4`),ip(rp(Z(e,`accent_color`)),.55),rp(`#210a18`)],l=(s.includes(` `)?rm(s):[s]).map((t,a)=>nm(t,n*.065,i,{style:c,font:o,seed:5+a,kind:Z(e,`lettering`)},r)),u=Math.trunc(Math.min(...l.map(e=>e.h))*.16),d=new b(Math.max(...l.map(e=>e.w)),l.reduce((e,t)=>e+t.h,0)-u*(l.length-1)),f=0;for(let e of l)d.over(e,d.w-e.w>>1,f),f+=e.h-u;return d}(a,c,l,o);if(g){let e=lf.includes(Z(a,`logo_corner`))?Z(a,`logo_corner`):`top-left`,t=Math.max(Math.trunc(l*.022),2);a.accent&&function(e,t,n,r,i){let a=new OffscreenCanvas(Math.min(Math.ceil(r*1.17)+2,e.w),Math.min(Math.ceil(i*1.17)+2,e.h)),o=a.getContext(`2d`,{willReadFrequently:!0});for(let[e,t,a]of[[1.17,n,95],[1.07,[255,255,255],215],[1,n,232]])for(let n of[`destination-out`,`source-over`])o.globalCompositeOperation=n,o.fillStyle=n===`source-over`?`rgba(${t.join()},${a/255})`:`#000`,o.beginPath(),o.moveTo(0,0),o.lineTo(r*e,0),o.lineTo(r*e*.8,i*e*.72),o.lineTo(0,i*e),o.fill();let s=new b(a.width,a.height,o.getImageData(0,0,a.width,a.height).data);t.includes(`right`)&&(s=s.flipped()),t.includes(`bottom`)&&(s=s.flipped(!0)),e.over(s,t.includes(`right`)?e.w-s.w:0,t.includes(`bottom`)?e.h-s.h:0)}(f,e,d,Math.min(Math.trunc((g.w+t*2)*1.22),c),Math.min(Math.trunc((g.h+t*2)*1.3),l));let n=e.includes(`left`)?t:c-g.w-t,r=e.includes(`top`)?t:l-g.h-t,i=Math.max(t/3,1),o=Math.ceil(i*4);f.paint([0,0,0],new y(g.w+2*o,g.h+2*o).paste(g.alpha(),o,o).blur(i).times(.5),n-o,r+Math.max(t>>2,1)-o),f.over(g,Math.max(n,0),Math.max(r,0))}let _=function(e,t,n,r,i){let a=Z(e,`font`),o=Z(e,`lettering`),s=n=>{let r=Z(e,n).replaceAll(`{name}`,t).trim();return!a||e.caps?r.toUpperCase():r},c=s(`top_text`),l=s(`title`),u=n*x(X(e,`title_size`),.1,.96),d=Math.min(r*.15,u/5),f=!!e.texture_tint,p=[],m=d;if(l){let t={style:ap(e,`title`),font:a,kind:o,texture:Z(e,`title_texture`),tint:f},n=nm(l,d,u,{...t,seed:11},i);p=n.h<r*.085&&l.includes(` `)?rm(l).map((e,n)=>nm(e,d*.82,u,{...t,seed:11+n},i)):[n],m=Math.min(Math.max(Math.max(...p.map(e=>e.h))/1.3,r*.07),d)}return c&&p.unshift(nm(c,m*X(e,`top_scale`),u*.85,{style:ap(e,`top`),font:a,seed:3,kind:o,texture:Z(e,`top_texture`),tint:f},i)),p}(a,n,c,l,o);if(_.length){let e=()=>_.slice(1).map((e,t)=>Math.trunc(Math.min(e.h,_[t].h)*.17)),t=e=>_.reduce((e,t)=>e+t.h,0)-e.reduce((e,t)=>e+t,0),n=e(),r=t(n);if(r>l*.6){let e=l*.6/r;_=_.map(t=>t.resize(Math.trunc(t.w*e),Math.trunc(t.h*e))),n=n.map(t=>Math.trunc(t*e)),r=t(n)}let i=Math.trunc(l*x(X(a,`margin`),0,.2)),o=h===`top`?i:h===`middle`?l-r>>1:l-r-i,s=_.map((e,t)=>{let r=Math.max(o,0);return o+=e.h-(n[t]??0),r}),u=x(X(a,`glow`),0,1);if(u){let e=new y(c,l);_.forEach((t,n)=>{let r=t.alpha();for(let e=0;e<r.data.length;e++)r.data[e]<170&&(r.data[e]=0);e.paste(r,c-t.w>>1,s[n],!0)}),f.paint(rp(Z(a,`glow_color`)),im(e,r/_.length,u))}_.forEach((e,t)=>f.over(e,c-e.w>>1,s[t]))}if(a.border){let e=(e,t,n)=>new y(c,l).rect(e,e,c-2*e,l-2*e,n).rect(e+t,e+t,c-2*(e+t),l-2*(e+t),0),t=Math.max(Math.trunc(l*.012),2);f.paint(d,e(0,t,255)).paint([255,255,255],e(t,Math.max(t>>2,1),220))}if(a.badge){let e=function(e,t,n){let r=n.pictures.get(`axiom`),i=r.resize(r.w*336*.82/r.h,275.52);e=e.trim();let a=e?function(e,t,n){if(!e||/[^ -~]/.test(e))return null;let r;try{let e=n.source?.read(`assets/minecraft/textures/font/ascii.png`);if(!e)return null;r=ea(e)}catch{return null}let i=r.h>>4,a=i/8,o=(e,t,n)=>t<i&&r.data[(((e>>4)*i+n)*r.w+(e&15)*i+t)*4+3]>127,s=[...e].map(e=>{let t=e.charCodeAt(0),n=-1;for(let e=0;e<i;e++)for(let r=0;r<i;r++)o(t,e,r)&&(n=e);return{c:t,wide:n>=0?n+1+Math.round(a):Math.round(4*a)}}),c=new y(s.reduce((e,t)=>e+t.wide,0)-Math.round(a),i),l=0;for(let{c:e,wide:t}of s){for(let n=0;n<t;n++)for(let t=0;t<i;t++)o(e,n,t)&&c.rect(l+n,t,1,1);l+=t}return c.nearest(Math.round(c.w*t/a),128)}(e,16,n)??lp(e,112,n.family.get(`Press Start 2P`)):null,o=228+i.w+(a?74+a.w:0),s=new OffscreenCanvas(o,336).getContext(`2d`,{willReadFrequently:!0});s.fillStyle=`rgba(208,208,207,0.98)`,s.beginPath(),s.roundRect(0,0,o,336,121),s.fill();let c=new b(o,336,s.getImageData(0,0,o,336).data),l=336-i.h>>1;return c.paint([88,88,90],dp([o,336],i.alpha(),114,l).grow(3)).over(i,114,l),a&&c.paint([6,6,8],a,114+i.w+74,112),t=Math.max(Math.trunc(t),24),c.resize(t,Math.max(Math.round(336*t/o),8))}(Z(a,`badge_text`),c*x(X(a,`badge_size`),.08,.8),o),t=Z(a,`badge_corner`),n=Math.max(Math.trunc(l*.035),2);f.over(e,t.includes(`left`)?n:Math.max(c-e.w-n,0),t.includes(`bottom`)?Math.max(l-e.h-n,0):n)}for(let e of u)e.front&&om(f,e,o);return f}function cm(e,t,n,r,i,a,o){let s=new Float32Array(e*t*3),c=S(n+4321),l=e/t;for(let n=0,u=0;n<t;n++){let d=(n+.5)/t,f=d<.68?d/.68:(d-.68)/.32,[p,m]=d<.68?[r,o]:[o,a];for(let n=0;n<e;n++){let e=(((n+.5)/t-l/2)/(l*.5))**2+((d-.46)/.52)**2,r=Math.exp(-e*1.3)*.92,a=1-.2*x(e-.55,0,1),o=(c()-.5)/255;for(let e=0;e<3;e++)s[u++]=x(((p[e]+(m[e]-p[e])*f)*(1-r)+i[e]*r)/255*a+o,0,1)}}return s}function lm(e,t,n,r){let i=[1,3,5].map(e=>parseInt(r.slice(e,e+2),16)),a=(.3*i[0]+.59*i[1]+.11*i[2])/255,o=e=>i.map(t=>t*(e+(.95-e)*a));return cm(e,t,n,o(.4),i,o(.6),o(.75))}const um={studio_dark:[`Studio, dark`,(e,t,n)=>cm(e,t,n,[14,16,22],[62,70,90],[10,11,16],[30,34,46])],studio_light:[`Studio, light`,(e,t,n)=>cm(e,t,n,[206,212,222],[255,255,255],[196,202,213],[230,233,239])],studio_color:[`Studio, my color`,(e,t,n)=>lm(e,t,n,`#1c6faf`)]};var dm=`// GPU port of tracer.py. Keep the two in step.
struct Uniforms {
  cam: array<vec4f, 4>,      // 15 camera floats
  env: array<vec4f, 12>,     // 48 environment floats (see tracer.py)
  grid: vec4u,               // nx, ny, nz, bounces
  bricks: vec4u,             // bx, by, bz, texture resolution
  lshape: vec4u,             // light cells x, y, z, light count
  ground: vec4f,             // y, kind, texture, unused
  ground_tint: vec4f,
  hole: vec4f,
  image: vec4u,              // width, height, seed, light-start table length
  tile: vec4u,               // x0, y0, sample, first row of this strip
};
@group(0) @binding(0) var<uniform> U: Uniforms;
@group(0) @binding(1) var<storage, read> grid: array<u32>;
@group(0) @binding(2) var<storage, read> bricks: array<u32>;
@group(0) @binding(3) var<storage, read> pal: array<vec4u>;      // start, count, group, water
@group(0) @binding(4) var<storage, read> quads: array<f32>;      // 32 per quad
@group(0) @binding(5) var<storage, read> texels: array<vec4f>;
@group(0) @binding(6) var<storage, read> lights: array<vec4f>;   // position, colour pairs
@group(0) @binding(7) var<storage, read> lindex: array<u32>;     // cell starts, then items
@group(0) @binding(8) var<storage, read_write> accum: array<f32>;

const BRICK: i32 = 8;
const LCELL: f32 = 12.0;
const BIG: f32 = 1e30;
const PI: f32 = 3.14159265358979;

fn E(i: u32) -> f32 { return U.env[i / 4u][i % 4u]; }
fn E3(i: u32) -> vec3f { return vec3f(E(i), E(i + 1u), E(i + 2u)); }
fn C(i: u32) -> f32 { return U.cam[i / 4u][i % 4u]; }
fn C3(i: u32) -> vec3f { return vec3f(C(i), C(i + 1u), C(i + 2u)); }

var<private> rng: u32;
fn rand() -> f32 {
  rng = rng * 747796405u + 2891336453u;
  var w = ((rng >> ((rng >> 28u) + 4u)) ^ rng) * 277803737u;
  w = (w >> 22u) ^ w;
  return f32(w >> 8u) / 16777216.0;
}
fn p5(x: f32) -> f32 { let s = x * x; return s * s * x; }
fn p6(x: f32) -> f32 { let s = x * x; return s * s * s; }

struct Hit { t: f32, q: i32, u: f32, v: f32 };

fn texel(t: u32, u: f32, v: f32) -> vec4f {
  let res = i32(U.bricks.w);
  let x = clamp(i32(u * f32(res)), 0, res - 1);
  let y = clamp(i32(v * f32(res)), 0, res - 1);
  return texels[t * u32(res * res) + u32(y * res + x)];
}
fn qv(b: u32, i: u32) -> vec3f { return vec3f(quads[b + i], quads[b + i + 1u], quads[b + i + 2u]); }
fn cell_index(c: vec3i) -> i32 { return (c.x * i32(U.grid.y) + c.y) * i32(U.grid.z) + c.z; }
fn block_at(i: i32) -> u32 { return (grid[u32(i) >> 1u] >> ((u32(i) & 1u) * 16u)) & 0xFFFFu; }
fn inside(c: vec3i) -> bool { return all(c >= vec3i(0)) && all(c < vec3i(U.grid.xyz)); }

fn hit_cell(p: u32, c: vec3i, o: vec3f, d: vec3f, tmin: f32, best: ptr<function, Hit>) -> bool {
  let lo = o - vec3f(c);
  let e = pal[p];
  var found = false;
  for (var q = e.x; q < e.x + e.y; q++) {
    let b = q * 32u;
    let n = qv(b, 3u);
    let denom = dot(d, n);
    if (denom > -1e-9) { continue; }
    let p0 = qv(b, 0u);
    let t = dot(p0 - lo, n) / denom;
    if (t < tmin || t > (*best).t + 1e-4) { continue; }
    let h = lo + d * t - p0;
    let a = dot(h, qv(b, 6u));
    let bb = dot(h, qv(b, 9u));
    if (a < -1e-5 || a > 1.00001 || bb < -1e-5 || bb > 1.00001) { continue; }
    let cull = i32(quads[b + 23u]);
    let grp = u32(quads[b + 25u]);
    if (cull >= 0 && grp > 0u) {
      var off = array<vec3i, 6>(vec3i(0,-1,0), vec3i(0,1,0), vec3i(0,0,-1), vec3i(0,0,1), vec3i(-1,0,0), vec3i(1,0,0));
      let j = c + off[cull];
      if (inside(j)) {
        let nb = pal[block_at(cell_index(j))];
        if (nb.z == grp || (grp == 1u && nb.w == 1u)) { continue; }
      }
    }
    let u = clamp(quads[b + 12u] + a * quads[b + 14u] + bb * quads[b + 16u], 0.0, 0.99999);
    let v = clamp(quads[b + 13u] + a * quads[b + 15u] + bb * quads[b + 17u], 0.0, 0.99999);
    if (texel(u32(quads[b + 22u]), u, v).a < 0.1) { continue; }
    *best = Hit(t, i32(q), u, v);
    found = true;
  }
  return found;
}

fn trace(o: vec3f, dir: vec3f, tmin: f32, tmax: f32, skip: i32) -> Hit {
  let d = select(dir, vec3f(1e-9), abs(dir) < vec3f(1e-9));
  let size = vec3i(U.grid.xyz);
  let ta = -o / d;
  let tb = (vec3f(size) - o) / d;
  let mn = min(ta, tb);
  let mx = max(ta, tb);
  let t0 = max(max(mn.x, mn.y), max(mn.z, tmin));
  let t1 = min(min(mx.x, mx.y), min(mx.z, tmax));
  var best = Hit(tmax, -1, 0.0, 0.0);
  if (t0 >= t1) { return best; }
  var c = clamp(vec3i(floor(o + d * (t0 + 1e-4))), vec3i(0), size - 1);
  let step = select(vec3i(-1), vec3i(1), d > vec3f(0.0));
  let ahead = select(vec3i(0), vec3i(1), d > vec3f(0.0));
  for (var iter = 0; iter < 4096; iter++) {
    let bc = c / BRICK;
    if (bricks[(bc.x * i32(U.bricks.y) + bc.y) * i32(U.bricks.z) + bc.z] == 0u) {
      let low = bc * BRICK;
      let tv = (vec3f(low + ahead * BRICK) - o) / d;
      let te = min(tv.x, min(tv.y, tv.z));
      if (te >= t1 || (best.q >= 0 && best.t <= te)) { break; }
      var n = clamp(vec3i(floor(o + d * te)), low, low + BRICK - 1);
      let outv = low + select(vec3i(-1), vec3i(BRICK), d > vec3f(0.0));
      if (tv.x <= tv.y && tv.x <= tv.z) { n.x = outv.x; }
      else if (tv.y <= tv.z) { n.y = outv.y; }
      else { n.z = outv.z; }
      c = n;
    } else {
      let tv = (vec3f(c + ahead) - o) / d;
      let te = min(tv.x, min(tv.y, tv.z));
      let idx = cell_index(c);
      let p = block_at(idx);
      if (p != 0u && idx != skip) { _ = hit_cell(p, c, o, d, tmin, &best); }
      if (te >= t1 || (best.q >= 0 && best.t <= te + 1e-4)) { break; }
      if (tv.x <= tv.y && tv.x <= tv.z) { c.x += step.x; }
      else if (tv.y <= tv.z) { c.y += step.y; }
      else { c.z += step.z; }
    }
    if (!inside(c)) { break; }
  }
  return best;
}

fn ground_hit(o: vec3f, d: vec3f) -> f32 {
  if (U.ground.y == 0.0 || d.y > -1e-6) { return BIG; }
  let h = U.hole;
  var t = (U.ground.x - o.y) / d.y;
  if (t > 1e-4) {
    let x = o.x + d.x * t; let z = o.z + d.z * t;
    if (!(h.x < x && x < h.z && h.y < z && z < h.w)) { return t; }
  }
  if (h.z > h.x) {
    t = (-0.002 - o.y) / d.y;
    let x = o.x + d.x * t; let z = o.z + d.z * t;
    if (t > 1e-4 && h.x - 0.01 < x && x < h.z + 0.01 && h.y - 0.01 < z && z < h.w + 0.01) { return t; }
  }
  return BIG;
}

fn transmission(o: vec3f, d: vec3f, tmax: f32, skip: i32) -> vec3f {
  let leaf = E(30u);
  var col = vec3f(1.0);
  var tmin = 1e-4;
  for (var i = 0; i < 8; i++) {
    let h = trace(o, d, tmin, tmax, skip);
    if (h.q < 0) { break; }
    let b = u32(h.q) * 32u;
    let mat = u32(quads[b + 24u]);
    if (mat == 0u && leaf > 0.0 && quads[b + 27u] == 1.0) {      // light filters through foliage
      let rgb = texel(u32(quads[b + 22u]), h.u, h.v).rgb * qv(b, 18u);
      let peak = max(rgb.r, max(rgb.g, rgb.b)) + 1e-4;
      col *= leaf * (0.55 + 0.45 * rgb / peak);
    }
    else if (mat == 0u) { return vec3f(0.0); }
    else if (mat == 2u) { col *= vec3f(0.78, 0.88, 0.93); }
    else {
      let s = texel(u32(quads[b + 22u]), h.u, h.v);
      col *= (1.0 - s.a) + s.a * s.rgb * (1.0 - 0.4 * s.a);
    }
    tmin = h.t + 1e-3;
  }
  if (U.ground.y == 1.0 && ground_hit(o, d) < tmax) { return vec3f(0.0); }
  return col;
}

fn hash2(x: i32, y: i32) -> f32 {
  var h = bitcast<u32>(x) * 374761393u + bitcast<u32>(y) * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return f32((h ^ (h >> 16u)) & 0xFFFFFFu) / 16777215.0;
}
fn vnoise(x: f32, y: f32) -> f32 {
  let ix = i32(floor(x)); let iy = i32(floor(y));
  var fx = x - f32(ix); var fy = y - f32(iy);
  fx = fx * fx * (3.0 - 2.0 * fx); fy = fy * fy * (3.0 - 2.0 * fy);
  let a = hash2(ix, iy) * (1.0 - fx) + hash2(ix + 1, iy) * fx;
  let b = hash2(ix, iy + 1) * (1.0 - fx) + hash2(ix + 1, iy + 1) * fx;
  return a * (1.0 - fy) + b * fy;
}
fn fbm(px: f32, py: f32) -> f32 {
  var s = 0.0; var a = 0.5; var x = px; var y = py;
  for (var i = 0; i < 5; i++) {
    s += a * vnoise(x, y);
    x = x * 2.03 + 11.7; y = y * 2.03 + 5.3; a *= 0.52;
  }
  return s;
}

fn sky(d: vec3f, disc: bool) -> vec3f {
  let k0 = 1.0 - max(d.y, 0.0);
  let k = k0 * k0 * k0 * k0;
  let cs = max(dot(d, E3(0u)), 0.0);
  let cs2 = cs * cs; let cs4 = cs2 * cs2; let cs8 = cs4 * cs4;
  let cs40 = cs8 * cs8 * cs8 * cs8 * cs8;
  var o = E3(6u) * (1.0 - k) + E3(9u) * k + E3(12u) * (cs4 * cs2 * 0.35 + cs40 * 0.5);
  if (E(22u) > 0.0 && d.y > 0.0) {
    let h = hash2(i32(floor(atan2(d.z, d.x) * 260.0)), i32(floor(asin(min(d.y, 1.0)) * 260.0)));
    if (h > 0.9965) { o += vec3f((h - 0.9965) * 180.0 * min(d.y * 5.0, 1.0)); }
  }
  if (d.y > 0.0) {
    let px = d.x / (d.y + 0.12); let pz = d.z / (d.y + 0.12);
    let n = fbm(px * 0.9 + 3.1, pz * 2.1 + 7.9);
    var cover = clamp((n - (0.74 - E(21u) * 0.34)) / 0.22, 0.0, 1.0);
    cover *= min(d.y * 9.0, 1.0) * 0.85;
    let shade = 0.65 + 0.7 * fbm(px * 2.3, pz * 3.7);
    o = o * (1.0 - cover) + (E3(15u) * shade + E3(12u) * cs4 * 0.45) * cover;
  } else {
    let f = min(-d.y * 6.0, 1.0);
    o = o * (1.0 - f) + E3(18u) * E(31u) * f;
  }
  if (E(27u) > 0.0 && d.y > -0.002 && d.y < 0.16) {
    let az = atan2(d.z, d.x);
    let ax = cos(az); let azz = sin(az);
    for (var layer = 0; layer < 2; layer++) {
      let l = f32(layer);
      let scale = 2.6 + l * 2.4;
      let n = fbm(ax * scale + 17.0 * l + 5.0, azz * scale + 3.0);
      let ridge = (0.085 - 0.045 * l) * clamp((n - 0.28) * 2.2, 0.0, 1.2);
      let cover = clamp((ridge - d.y) / 0.0015, 0.0, 1.0) * E(27u);
      let mist = 0.74 - 0.22 * l + 0.2 * max(1.0 - d.y / (ridge + 1e-6), 0.0);
      let hill = (E3(6u) * 0.35 + vec3f(0.012, 0.02, 0.016) * E(23u)) * (1.0 - mist);
      let far = E3(18u) + E3(12u) * p5(cs) * 0.4;
      o = o * (1.0 - cover) + (hill + far * mist) * cover;
    }
  }
  if (disc && dot(d, E3(0u)) > 0.99985) { o += E3(3u) * 9.0; }
  return o;
}

fn cone_dir(v: vec3f, spread: f32) -> vec3f {
  let z = rand() * 2.0 - 1.0;
  let phi = rand() * 2.0 * PI;
  let r = sqrt(max(1.0 - z * z, 0.0));
  let radius = pow(max(rand(), 1e-7), 1.0 / 3.0);   // uniform in the unit ball
  return normalize(v + vec3f(r * cos(phi), r * sin(phi), z) * radius * spread);
}

fn hemisphere(n: vec3f) -> vec3f {
  let r1 = rand(); let r2 = rand();
  let r = sqrt(r1); let phi = 2.0 * PI * r2;
  let a = r * cos(phi); let b = r * sin(phi); let c = sqrt(max(1.0 - r1, 0.0));
  let sg = select(-1.0, 1.0, n.z >= 0.0);
  let k = -1.0 / (sg + n.z);
  let m = n.x * n.y * k;
  return vec3f(a * (1.0 + sg * n.x * n.x * k) + b * m + c * n.x,
               a * sg * m + b * (sg + n.y * n.y * k) + c * n.y,
               a * -sg * n.x + b * -n.y + c * n.z);
}

fn block_light(p: vec3f, n: vec3f) -> vec3f {
  if (any(p < vec3f(0.0))) { return vec3f(0.0); }
  let cc = vec3u(p / LCELL);
  if (any(cc >= U.lshape.xyz)) { return vec3f(0.0); }
  let key = (cc.x * U.lshape.y + cc.y) * U.lshape.z + cc.z;
  let s = lindex[key];
  let count = lindex[key + 1u] - s;
  if (count == 0u) { return vec3f(0.0); }
  let m = min(count, 24u);
  var total = 0.0; var pick = -1; var pw = 0.0;
  for (var k = 0u; k < m; k++) {
    var j = s + k;
    if (count > 24u) { j = s + min(u32(rand() * f32(count)), count - 1u); }
    let i = lindex[U.image.w + j];
    let l = lights[i * 2u].xyz - p;
    let d2 = dot(l, l);
    if (d2 > 256.0) { continue; }
    let cosn = dot(l, n) / sqrt(d2 + 1e-9);
    if (cosn <= 0.0) { continue; }
    let q = 1.0 - d2 / 256.0;
    let col = lights[i * 2u + 1u].xyz;
    let wt = (col.x + col.y + col.z) * cosn * q * q / (d2 + 0.6);
    total += wt;
    if (rand() * total < wt) { pick = i32(i); pw = wt; }
  }
  if (pick < 0) { return vec3f(0.0); }
  let centre = lights[u32(pick) * 2u].xyz;
  let jit = (vec3f(rand(), rand(), rand()) - 0.5) * 0.25;
  let l = centre + jit - p;
  let d = length(l) + 1e-9;
  let d2 = d * d;
  if (d2 > 256.0) { return vec3f(0.0); }
  let tr = transmission(p, l / d, d, cell_index(vec3i(centre)));
  let cosn = max(dot(l / d, n), 0.0);
  let q = 1.0 - d2 / 256.0;
  let scale = cosn * q * q / (d2 + 0.6) * (total * f32(count) / f32(m)) / pw * E(26u) * 0.75;
  return lights[u32(pick) * 2u + 1u].xyz * scale * tr;
}

struct Result { col: vec3f, alb: vec3f, nrm: vec3f, depth: f32, build: f32, opacity: f32 };

fn radiance(origin: vec3f, direction: vec3f) -> Result {
  var o = origin; var d = direction;
  var thr = vec3f(1.0); var col = vec3f(0.0);
  var specular = true; var in_water = false; var have_aov = false;
  var bounce = 0u;
  var first_t = 1e5;
  var build = 0.0;
  var opacity = 1.0;
  var unbent = true;               // the camera ray has only passed straight through things
  var alb = vec3f(1.0); var nrm = vec3f(0.0);
  for (var depth = 1; depth <= 24; depth++) {
    let h = trace(o, d, 1e-4, BIG, -1);
    var t = h.t;
    var ground = false;
    let tg = ground_hit(o, d);
    if (tg < t) { t = tg; ground = true; }
    let solid = h.q >= 0 || ground;
    if (depth == 1) {
      first_t = select(1e5, t, solid);
      if (h.q >= 0 && !ground) {
        let bp = o + d * t;
        if (bp.x >= E(40u) - 0.01 && bp.x <= E(42u) + 0.01 && bp.z >= E(41u) - 0.01 && bp.z <= E(43u) + 0.01) {
          build = 1.0;
        }
      }
    }
    if (in_water && solid) {
      let wd = min(t, 8.0);
      if (E(39u) > 0.0) {                              // the water itself scatters some light
        let amount = E(39u) * (1.0 - exp(-0.5 * wd));
        col += thr * vec3f(0.008, 0.075, 0.17) * (E3(6u) + E3(9u) + 0.12 * E3(3u)) * amount;
        thr *= 1.0 - 0.45 * min(amount, 1.0);
      }
      thr *= exp(vec3f(-0.24, -0.095, -0.065) * E(38u) * wd);
    }
    if (!solid) {
      if (E(44u) > 0.0 && unbent && in_water) {      // water with nothing behind it keeps a body
        col += thr * vec3f(0.008, 0.075, 0.17) * (E3(6u) + E3(9u) + 0.12 * E3(3u));
        break;
      }
      if (E(44u) > 0.0 && unbent) {                  // nothing there: a see-through sample
        opacity = 0.0;
        first_t = 1e5;
        if (!have_aov) { alb = vec3f(0.0); }
        break;
      }
      col += thr * sky(d, specular) * select(E(23u), 1.0, specular);
      break;
    }
    let hp = o + d * t;
    var n: vec3f; var mat: u32; var s: vec4f;
    var emit = 0.0;
    if (ground) {
      n = vec3f(0.0, 1.0, 0.0);
      let bed = hp.y < U.ground.x - 0.001 && U.hole.z > U.hole.x;
      mat = select(0u, 2u, U.ground.y == 2.0 && !bed);
      s = texel(u32(U.ground.z), hp.x - floor(hp.x), hp.z - floor(hp.z));
      var vary = 0.78 + 0.42 * fbm(hp.x * 0.09, hp.z * 0.09);
      if (bed) { vary *= 0.3; }
      s = vec4f(s.rgb * U.ground_tint.rgb * vary, s.a);
    } else {
      let b = u32(h.q) * 32u;
      n = qv(b, 3u);
      mat = u32(quads[b + 24u]);
      s = texel(u32(quads[b + 22u]), h.u, h.v);
      s = vec4f(s.rgb * qv(b, 18u), s.a);
      emit = quads[b + 21u];
      if (emit > 0.0 && quads[b + 26u] == 1.0) {
        let lum = max(s.r, max(s.g, s.b));
        emit *= clamp((lum - 0.28) / 0.3, 0.0, 1.0);
      }
    }

    if (mat == 2u) {
      if (abs(n.y) > 0.5) {
        let gx = vnoise(hp.x * 1.3, hp.z * 1.3) + 0.5 * vnoise(hp.x * 3.1 + 9.0, hp.z * 3.1);
        let gz = vnoise(hp.x * 1.3 + 31.0, hp.z * 1.3 + 17.0) + 0.5 * vnoise(hp.x * 3.1, hp.z * 3.1 + 23.0);
        n = normalize(vec3f((gx - 0.75) * 0.07, 1.0, (gz - 0.75) * 0.07));
      }
      let cosi = clamp(-dot(d, n), 0.0, 1.0);
      if (rand() < 0.03 + 0.97 * p5(1.0 - cosi)) {
        d = d - 2.0 * dot(d, n) * n;
        if (n.y > 0.5) { d.y = abs(d.y); }
        o = vec3f(hp.x, hp.y + 1e-3 * n.y, hp.z);
        specular = true;
        unbent = false;
        continue;
      }
      if (ground) {
        col += thr * vec3f(0.006, 0.035, 0.05) * (E3(9u) + E3(6u) + 0.1) * 1.6;
        break;
      }
      thr *= vec3f(0.82, 0.93, 0.97);
      in_water = true;
      o = hp + d * 1e-3;
      continue;
    }
    if (mat == 1u) {
      let cosi = min(abs(dot(d, n)), 1.0);
      if (rand() < 0.04 + 0.96 * p5(1.0 - cosi)) {
        d = d - 2.0 * dot(d, n) * n;
        o = hp + n * 1e-3;
        specular = true;
        unbent = false;
        continue;
      }
      if (rand() >= s.a) {
        o = hp + d * 1e-3;
        thr *= vec3f(0.93, 0.96, 0.97);
        continue;
      }
    }

    if (!have_aov) {
      have_aov = true;
      if (emit <= 0.0) { alb = s.rgb * thr; }
      nrm = n;
    }
    if (emit > 0.0 && specular) { col += thr * s.rgb * emit; }
    thr *= s.rgb;
    let p = hp + n * 1e-3;

    let sun = cone_dir(E3(0u), E(29u));
    let ndl = dot(n, sun);
    if (ndl > 0.0) { col += thr * E3(3u) * ndl * transmission(p, sun, BIG, -1); }
    if (U.lshape.w > 0u) { col += thr * block_light(p, n); }

    bounce++;
    if (bounce > U.grid.w) { break; }
    specular = false;
    unbent = false;
    o = p;
    d = hemisphere(n);
  }
  return Result(col, alb, nrm, first_t, build, opacity);
}

fn atmosphere(o: vec3f, d: vec3f, color: vec3f, dist: f32) -> vec3f {
  if (dist >= 1e5 || E(24u) <= 0.0) { return color; }
  let amount = 1.0 - exp(-E(24u) * max(dist - E(25u), 0.0));
  let cs = max(dot(d, E3(0u)), 0.0);
  var out = color * (1.0 - amount) + (E3(18u) + E3(12u) * p5(cs) * 0.4) * amount;
  let lo = E(25u) * 0.65;
  if (dist > lo) {
    let far = min(dist, lo + 160.0);
    let s = lo + rand() * (far - lo);
    let tr = transmission(o + d * s, E3(0u), BIG, -1);
    let k = (1.0 - exp(-E(24u) * (far - lo) * 0.55)) * (0.025 + 0.22 * p6(cs));
    out += E3(3u) * tr * k * 0.35;
  }
  return out;
}

// Aerial perspective measured relative to the build: rgb = added light, a = surface kept.
fn depth_haze(o: vec3f, d: vec3f, forward: f32, dist: f32) -> vec4f {
  if (dist >= 1e5 || E(34u) <= 0.0) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  let z = dist * forward;
  let span = E(33u) - E(32u);
  let u = clamp((z - E(32u)) / span, 0.0, 1.0);
  let height = clamp((o.y + d.y * dist - E(35u)) / E(36u), 0.0, 1.0);
  var amount = E(34u) * pow(max(u, 1e-6), 1.6) * (1.0 - 0.55 * height);
  let beyond = max(z - E(33u), 0.0) / (1.4 * span);
  amount += (1.0 - amount) * (1.0 - exp(-beyond * beyond)) * min(E(34u) * 5.0, 1.0);
  let cs = max(dot(d, E3(0u)), 0.0);
  let cs2 = cs * cs; let cs8 = cs2 * cs2 * cs2 * cs2;
  let glow = p6(cs) * 0.35 + cs8 * cs8 * cs8 * cs8 * cs8 * 0.5;
  return vec4f((E3(9u) + E3(12u) * glow) * amount, 1.0 - amount);
}

fn pixel_offset(sigma: f32) -> f32 {
  if (sigma <= 0.0) { return rand(); }
  let r = sigma * sqrt(-2.0 * log(1.0 - rand() * 0.989));
  return 0.5 + r * cos(2.0 * PI * rand());
}

fn mix_bits(v: u32) -> u32 {
  var x = v;
  x = (x ^ (x >> 16u)) * 0x7feb352du;
  x = (x ^ (x >> 15u)) * 0x846ca68bu;
  return x ^ (x >> 16u);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = U.tile.x + gid.x;
  let y = U.tile.y + gid.y;
  let width = U.image.x; let height = U.image.y;
  if (x >= width || y >= height) { return; }
  rng = mix_bits(mix_bits(mix_bits(U.image.z) ^ (y * width + x)) ^ U.tile.z);
  let sx = (2.0 * (f32(x) + pixel_offset(E(37u))) / f32(width) - 1.0) * C(12u);
  let sy = (1.0 - 2.0 * (f32(y) + pixel_offset(E(37u))) / f32(height)) * C(12u) * f32(height) / f32(width);
  let aim = C3(9u) + C3(3u) * sx + C3(6u) * sy;
  let focus = C3(0u) + aim * C(14u);
  let r = sqrt(rand()) * C(13u);
  let phi = rand() * 2.0 * PI;
  let o = C3(0u) + C3(3u) * r * cos(phi) + C3(6u) * r * sin(phi);
  let d = normalize(focus - o);
  let res = radiance(o, d);
  var c = res.col;
  if (E(28u) == 0.0) { c = atmosphere(o, d, c, res.depth); }
  var lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  if (lum > 14.0) { c *= 14.0 / lum; lum = 14.0; }
  var alb = res.alb;
  var hz = vec4f(0.0, 0.0, 0.0, 1.0);
  if (E(28u) > 0.0) {
    // haze is stored apart so the denoiser never mixes it with surface colour
    hz = depth_haze(o, d, dot(d, C3(9u)), res.depth);
    c *= hz.a; alb *= hz.a; lum *= hz.a;
  }
  let base = ((y - U.tile.w) * width + x) * 17u;
  var v = array<f32, 17>(c.x, c.y, c.z, alb.x, alb.y, alb.z,
                         res.nrm.x, res.nrm.y, res.nrm.z, log(1.0 + res.depth),
                         log(1.0 + lum), log(1.0 + lum) * log(1.0 + lum),
                         hz.x, hz.y, hz.z, res.build, res.opacity);
  for (var i = 0u; i < 17u; i++) { accum[base + i] += v[i]; }
}
`,eh=`// The web engine's path tracer. Compiled together with tracer.wgsl, whose inputs, sky and random numbers it uses, but it follows
// Blender's Cycles instead: the same surfaces, rounded edges, lamps, fog, clouds and bounce rules as mccine/blender_scene.py.
struct Cloud {
  at: vec4f,        // centre, width
  turn: vec4f,      // cosine, sine, mirrored (-1 or 1), thickness per block
  tex: vec4f,       // first slice in the atlas, cells across, deep, up
};
struct Extra {
  middle: vec4f,    // foot of the build, its size
  fog: vec4f,       // thickness per block, colour of its light
  floor: vec4f,     // studio floor: colour, shine (-1: no floor; -2: none, but shiny things see the studio)
  studio: vec4f,    // what shiny things see instead of the sky when there is a floor; number of clouds
  rules: vec4f,     // rounded edges (0/1), most glossy bounces, most bounces in fog and clouds, most bounces
  clouds: array<Cloud, 64>,
};
@group(1) @binding(0) var<uniform> A: Extra;
@group(1) @binding(1) var shapes: texture_3d<f32>;
@group(1) @binding(2) var smooth_edge: sampler;

const SOLID = 0u; const CUTOUT = 1u; const LEAVES = 2u; const GLASS = 3u; const WATER = 4u;
const GROUND = 5u; const OCEAN = 6u; const FLOOR = 7u;
const NEAR: f32 = 2e-4;
const NARROW: f32 = 0.02;          // smoother than this, the sun is found by following the reflection

/** Pairs of random numbers that fill the square evenly over a pixel's samples, for the choices that matter most:
 * 0 the place in the pixel, 1 the place on the sun and 2 the way onwards at the first surface, 3 the lens. */
var<private> pixel_seed: u32;
fn even(k: u32) -> vec2f {
  var step = array<vec2f, 6>(vec2f(0.92160, 0.84933), vec2f(0.78275, 0.72139), vec2f(0.66483, 0.61271), vec2f(0.56467, 0.52040), vec2f(0.47960, 0.44200), vec2f(0.40735, 0.37542));
  let h = mix_bits(pixel_seed + k * 0x9E3779B9u);
  return fract(vec2f(f32(h & 0xFFFFu), f32(h >> 16u)) / 65536.0 + fract(step[k] * f32(U.tile.z)));
}
fn spread(n: vec3f, r: vec2f) -> vec3f {                           // hemisphere() with given numbers
  let phi = 2.0 * PI * r.y; let a = sqrt(r.x);
  return normalize(basis(n) * vec3f(a * cos(phi), a * sin(phi), sqrt(max(1.0 - r.x, 0.0))));
}

// ---------- what a ray meets ----------
struct Met { t: f32, q: i32, a: f32, b: f32, cell: vec3i, back: bool };

fn hidden_face(c: vec3i, cull: i32, grp: u32) -> bool {        // faces that are not in Blender's mesh
  var off = array<vec3i, 6>(vec3i(0,-1,0), vec3i(0,1,0), vec3i(0,0,-1), vec3i(0,0,1), vec3i(-1,0,0), vec3i(1,0,0));
  let j = c + off[cull];
  if (!inside(j)) { return false; }
  let nb = pal[block_at(cell_index(j))];
  return ((nb.w >> (1u + u32(cull ^ 1))) & 1u) == 1u || (grp > 0u && nb.z == grp);
}

var<private> passed: array<vec2i, 2>;                             // shadow rays: the last two faces they went through (face, block)
fn meet_cell(p: u32, c: vec3i, o: vec3f, d: vec3f, tmin: f32, best: ptr<function, Met>, shadow: bool) {
  let lo = o - vec3f(c);
  let e = pal[p];
  for (var q = e.x; q < e.x + e.y; q++) {
    let b = q * 32u;
    let n = qv(b, 3u);
    let denom = dot(d, n);
    if (abs(denom) < 1e-9) { continue; }
    let p0 = qv(b, 0u);
    let t = dot(p0 - lo, n) / denom;
    // where two blocks touch, the side that faces the ray comes first
    if (t < tmin || (t >= (*best).t && !((*best).back && denom < 0.0 && t < (*best).t + 1e-4))) { continue; }
    if (shadow) {
      if (quads[b + 21u] != 0.0) { continue; }                   // a lantern can't block its own light
      let me = vec2i(i32(q), cell_index(c));
      if (all(me == passed[0]) || all(me == passed[1])) { continue; }
    }
    let h = lo + d * t - p0;
    let x = dot(h, qv(b, 6u));
    let y = dot(h, qv(b, 9u));
    if (x < -1e-5 || x > 1.00001 || y < -1e-5 || y > 1.00001) { continue; }
    let cull = i32(quads[b + 23u]);
    if (cull >= 0 && hidden_face(c, cull, u32(quads[b + 25u]))) { continue; }
    *best = Met(t, i32(q), x, y, c, denom > 0.0);
  }
}

fn meet(o: vec3f, dir: vec3f, tmin: f32, tmax: f32, shadow: bool) -> Met {
  let d = select(dir, vec3f(1e-9), abs(dir) < vec3f(1e-9));
  let size = vec3i(U.grid.xyz);
  let inv = 1.0 / d;
  let ta = (vec3f(-0.01) - o) * inv;
  let tb = (vec3f(size) + 0.01 - o) * inv;
  let mn = min(ta, tb);
  let mx = max(ta, tb);
  let t0 = max(max(mn.x, mn.y), max(mn.z, 0.0));
  let t1 = min(min(mx.x, mx.y), min(mx.z, tmax));
  var best = Met(tmax, -1, 0.0, 0.0, vec3i(0), false);
  if (t0 >= t1) { return best; }
  var c = clamp(vec3i(floor(o + d * (t0 + 1e-4))), vec3i(0), size - 1);
  let step = select(vec3i(-1), vec3i(1), d > vec3f(0.0));
  let ahead = select(vec3i(0), vec3i(1), d > vec3f(0.0));
  for (var iter = 0; iter < 4096; iter++) {
    let bc = c / BRICK;
    if (bricks[(bc.x * i32(U.bricks.y) + bc.y) * i32(U.bricks.z) + bc.z] == 0u) {
      let low = bc * BRICK;
      let tv = (vec3f(low + ahead * BRICK) - o) * inv;
      let te = min(tv.x, min(tv.y, tv.z));
      if (te >= t1 || best.t + select(0.0, 1e-4, best.back) <= te) { break; }
      var n = clamp(vec3i(floor(o + d * te)), low, min(low + BRICK, size) - 1);
      let outv = low + select(vec3i(-1), vec3i(BRICK), d > vec3f(0.0));
      if (tv.x <= tv.y && tv.x <= tv.z) { n.x = outv.x; }
      else if (tv.y <= tv.z) { n.y = outv.y; }
      else { n.z = outv.z; }
      c = n;
    } else {
      let tv = (vec3f(c + ahead) - o) * inv;
      let te = min(tv.x, min(tv.y, tv.z));
      let p = block_at(cell_index(c));
      if (p != 0u) { meet_cell(p, c, o, d, tmin, &best, shadow); }
      if (te >= t1 || best.t + select(0.0, 1e-4, best.back) <= te) { break; }
      if (tv.x <= tv.y && tv.x <= tv.z) { c.x += step.x; }
      else if (tv.y <= tv.z) { c.y += step.y; }
      else { c.z += step.z; }
    }
    if (!inside(c)) { break; }
  }
  return best;
}

fn plain_hit(o: vec3f, d: vec3f) -> f32 {                         // the ground, open under the build's own floor
  if (U.ground.y == 0.0 || abs(d.y) < 1e-7) { return BIG; }
  let t = (U.ground.x - o.y) / d.y;
  if (t < NEAR) { return BIG; }
  let p = o + d * t; let h = U.hole;
  if (h.x < p.x && p.x < h.z && h.y < p.z && p.z < h.w) { return BIG; }
  return t;
}

fn quad_texel(m: Met) -> vec4f {
  let b = u32(m.q) * 32u;
  let u = clamp(quads[b + 12u] + m.a * quads[b + 14u] + m.b * quads[b + 16u], 0.0001, 0.9999);
  let v = clamp(quads[b + 13u] + m.a * quads[b + 15u] + m.b * quads[b + 17u], 0.0001, 0.9999);
  let s = texel(u32(quads[b + 22u]), u, v);
  return vec4f(s.rgb * qv(b, 18u), s.a);
}

// ---------- Blender's noise texture ----------
fn turn_left(x: u32, k: u32) -> u32 { return (x << k) | (x >> (32u - k)); }
fn lattice(x: i32, y: i32, z: i32) -> u32 {
  let s = 0xdeadbeefu + 12u + 13u;
  var a = s + bitcast<u32>(x); var b = s + bitcast<u32>(y); var c = s + bitcast<u32>(z);
  c ^= b; c -= turn_left(b, 14u); a ^= c; a -= turn_left(c, 11u); b ^= a; b -= turn_left(a, 25u);
  c ^= b; c -= turn_left(b, 16u); a ^= c; a -= turn_left(c, 4u); b ^= a; b -= turn_left(a, 14u); c ^= b; c -= turn_left(b, 24u);
  return c;
}
fn slope(h0: u32, x: f32, y: f32, z: f32) -> f32 {
  let h = h0 & 15u;
  let u = select(y, x, h < 8u);
  let v = select(select(z, x, h == 12u || h == 14u), y, h < 4u);
  return select(u, -u, (h & 1u) != 0u) + select(v, -v, (h & 2u) != 0u);
}
fn perlin(p: vec3f) -> f32 {
  let i = vec3i(floor(p)); let f = p - floor(p);
  let k = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let g = f - 1.0;
  let a = mix(slope(lattice(i.x, i.y, i.z), f.x, f.y, f.z), slope(lattice(i.x + 1, i.y, i.z), g.x, f.y, f.z), k.x);
  let b = mix(slope(lattice(i.x, i.y + 1, i.z), f.x, g.y, f.z), slope(lattice(i.x + 1, i.y + 1, i.z), g.x, g.y, f.z), k.x);
  let c = mix(slope(lattice(i.x, i.y, i.z + 1), f.x, f.y, g.z), slope(lattice(i.x + 1, i.y, i.z + 1), g.x, f.y, g.z), k.x);
  let e = mix(slope(lattice(i.x, i.y + 1, i.z + 1), f.x, g.y, g.z), slope(lattice(i.x + 1, i.y + 1, i.z + 1), g.x, g.y, g.z), k.x);
  return 0.982 * mix(mix(a, b, k.y), mix(c, e, k.y), k.z);
}
fn noise(p0: vec3f, size: f32, detail: i32, rough: f32) -> f32 {  // p0 in Blender's axes
  var p = p0 * size; var sum = 0.0; var amp = 1.0; var most = 0.0;
  for (var i = 0; i <= detail; i++) { sum += perlin(p) * amp; most += amp; amp *= rough; p *= 2.0; }
  return 0.5 * sum / most + 0.5;
}
fn axes(p: vec3f) -> vec3f { return vec3f(p.x, -p.z, p.y); }

fn basis(n: vec3f) -> mat3x3f {
  let a = select(vec3f(n.z - n.y, n.x + n.z, -n.y - n.x), vec3f(n.z - n.y, n.x - n.z, n.y - n.x), n.x != n.y || n.x != n.z);
  let t = normalize(a);
  return mat3x3f(t, cross(n, t), n);
}

fn ripples(p: vec3f, n: vec3f, strength: f32) -> vec3f {          // the bump node over the noise
  let m = basis(n); let e = 0.01;
  let h = noise(axes(p), 1.1, 3, 0.5);
  let gx = (noise(axes(p + m[0] * e), 1.1, 3, 0.5) - h) / e;
  let gy = (noise(axes(p + m[1] * e), 1.1, 3, 0.5) - h) / e;
  return normalize(mix(n, normalize(n - 0.12 * (m[0] * gx + m[1] * gy)), strength));
}

// ---------- rounded edges: the average direction of all surface within the radius (Cycles' bevel node) ----------
fn bevel_weight(r: f32) -> f32 { let f = max(ROUND - r, 0.0); return f * f * f; }
const ROUND: f32 = 0.035;
fn bevel_radius(x: f32) -> f32 {                                  // where x of the weight 10 (1-r)^3 / pi on a disc is inside
  var r = 0.5;
  for (var i = 0; i < 8; i++) {
    let r2 = r * r;
    let f = 10.0 * r2 - 20.0 * r2 * r + 15.0 * r2 * r2 - 4.0 * r2 * r2 * r - x;
    let g = 20.0 * r * (1.0 - r) * (1.0 - r) * (1.0 - r);
    r = clamp(r - f / max(g, 1e-3), 0.0, 1.0);
  }
  return r * ROUND;
}
fn rounded(p: vec3f, n: vec3f, m: Met) -> vec3f {
  // most points are far from any edge
  let b = u32(m.q) * 32u;
  let la = 1.0 / length(qv(b, 6u)); let lb = 1.0 / length(qv(b, 9u));
  if (min(m.a, 1.0 - m.a) * la > ROUND && min(m.b, 1.0 - m.b) * lb > ROUND) { 
    // but something may stand on it
    let q = p + n * 0.02;
    let near = vec3i(floor(q)); 
    if (!inside(near)) { return n; }
    let id = block_at(cell_index(near));
    if (id == 0u || pal[id].y > 24u) { return n; }
  }
  let axis = basis(n);
  var sum = vec3f(0.0);
  for (var i = 0; i < 4; i++) {
    let pick = rand();
    var dn = n; var dt = axis[0]; var db = axis[1];
    var share = vec3f(0.25, 0.25, 0.5);                           // of the t, b and n axes
    if (pick >= 0.75) { dn = axis[1]; db = n; share = vec3f(0.25, 0.5, 0.25); }
    else if (pick >= 0.5) { dn = axis[0]; dt = n; share = vec3f(0.5, 0.25, 0.25); }
    let r = bevel_radius((f32(i) + rand()) / 4.0);
    let phi = 2.0 * PI * rand();
    let high = sqrt(max(ROUND * ROUND - r * r, 0.0));
    let from_ = p + dn * high + (dt * cos(phi) + db * sin(phi)) * r;
    // everything along this short line
    let lo = vec3i(floor(min(from_, from_ - dn * 2.0 * high) - 0.002));
    let hi = vec3i(floor(max(from_, from_ - dn * 2.0 * high) + 0.002));
    for (var x = lo.x; x <= hi.x; x++) { for (var y = lo.y; y <= hi.y; y++) { for (var z = lo.z; z <= hi.z; z++) {
      let c = vec3i(x, y, z);
      if (!inside(c)) { continue; }
      let e = pal[block_at(cell_index(c))];
      for (var q = e.x; q < e.x + min(e.y, 24u); q++) {
        let k = q * 32u;
        if (quads[k + 21u] != 0.0) { continue; }
        let hn = qv(k, 3u);
        let along = dot(-dn, hn);
        if (abs(along) < 1e-6) { continue; }
        let l = from_ - vec3f(c) - qv(k, 0u);
        let t = -dot(l, hn) / along;
        if (t < 0.0 || t > 2.0 * high) { continue; }
        let h = l - dn * t;
        let u = dot(h, qv(k, 6u)); let v = dot(h, qv(k, 9u));
        if (u < 0.0 || u > 1.0 || v < 0.0 || v > 1.0) { continue; }
        let cull = i32(quads[k + 23u]);
        if (cull >= 0 && hidden_face(c, cull, u32(quads[k + 25u]))) { continue; }
        let pd = share * abs(vec3f(dot(axis[0], hn), dot(axis[1], hn), dot(n, hn)));
        let mine = max(dot(abs(vec3f(dot(dn, axis[0]), dot(dn, axis[1]), dot(dn, n))), pd), 1e-6);
        sum += hn * mine / max(dot(pd, pd), 1e-8) * bevel_weight(length(from_ - dn * t - p)) / max(bevel_weight(r), 1e-12);
      }
    } } }
  }
  if (dot(sum, sum) < 1e-12) { return n; }
  let out = normalize(sum);
  return select(n, out, dot(out, n) > 0.05);
}

// ---------- surfaces ----------
fn fresnel(c0: f32, eta: f32) -> f32 {                            // glass-like materials
  let c = abs(c0);
  let g2 = eta * eta - 1.0 + c * c;
  if (g2 <= 0.0) { return 1.0; }
  let g = sqrt(g2);
  let a = (g - c) / (g + c);
  let b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0);
  return 0.5 * a * a * (1.0 + b * b);
}
fn ior_of(f0: f32) -> f32 { let s = sqrt(f0); return (1.0 + s) / (1.0 - s); }
fn shine_table(nv: f32, rough: f32) -> vec2f {                    // how much a rough mirror returns: colour * x + y
  let r = rough * vec4f(-1.0, -0.0275, -0.572, 0.022) + vec4f(1.0, 0.0425, 1.04, -0.04);
  let a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
  return max(vec2f(-1.04, 1.04) * a + r.zw, vec2f(0.0));
}
/** What is left of a surface once textures and nodes are worked out. */
struct Skin {
  diffuse: vec3f, rough: f32,
  metal: vec3f, f0: f32,          // weight times colour of metal; reflectance of the clear layer
  through: vec3f, metallic: f32,  // light that comes through from behind
  coat: f32, coat_rough: f32, coat_ior: f32, whole: f32,   // whole: share of the clear layer
};
fn lobe(n: vec3f, v: vec3f, l: vec3f, a: f32) -> vec2f {          // GGX times cosine and pi; angle for fresnel
  let nl = dot(n, l); let nv = max(dot(n, v), 1e-4);
  if (nl <= 0.0) { return vec2f(0.0); }
  let h = normalize(v + l); let nh = dot(n, h); let a2 = a * a;
  let k = nh * nh * (a2 - 1.0) + 1.0;
  let d = a2 / max(k * k, 1e-12);
  let gv = nl * sqrt(nv * nv * (1.0 - a2) + a2);
  let gl = nv * sqrt(nl * nl * (1.0 - a2) + a2);
  return vec2f(d * 0.5 / max(gv + gl, 1e-7) * nl, dot(v, h));
}
/** Light from direction l that goes on towards v, for light that would make a white surface 1 bright when it comes straight down. */
fn shade(s: Skin, n: vec3f, ng: vec3f, v: vec3f, l: vec3f, shiny: bool, lamp: bool) -> vec3f {
  let c = dot(n, l);
  if (dot(ng, l) <= 0.0) { return s.through * max(-c, 0.0); }
  if (c <= 0.0) { return vec3f(0.0); }
  if (!shiny) { return s.diffuse * c; }
  let nv = max(dot(n, v), 1e-3);
  var top = 1.0; var out = vec3f(0.0);
  if (s.coat > 0.0) {
    let f = pow((s.coat_ior - 1.0) / (s.coat_ior + 1.0), 2.0);
    let e = shine_table(nv, s.coat_rough);
    top = 1.0 - s.coat * (f * e.x + e.y);
    let a = s.coat_rough * s.coat_rough;
    if (a > NARROW && !lamp) { let g = lobe(n, v, l, a); out += s.coat * g.x * fresnel(g.y, s.coat_ior); }
  }
  let a = max(s.rough * s.rough, 1e-4); let e = shine_table(nv, s.rough);
  if (a > NARROW && !lamp) {                                       // the lamps don't show in shiny things
    let g = lobe(n, v, l, a);
    let schlick = p5(1.0 - clamp(g.y, 0.0, 1.0));
    out += top * g.x * (s.whole * fresnel(g.y, ior_of(s.f0)));
    out += top * g.x * (s.metal + (s.metallic - s.metal) * schlick) * (1.0 + s.metal * (1.0 / max(e.x + e.y, 0.1) - 1.0));
  }
  return out + top * (1.0 - s.whole * (s.f0 * e.x + e.y)) * s.diffuse * c;
}

fn microfacet(n: vec3f, v: vec3f, a: f32) -> vec3f {              // a visible facet of a rough surface
  let m = basis(n);
  let lv = vec3f(dot(m[0], v), dot(m[1], v), max(dot(n, v), 1e-4));
  let s = normalize(vec3f(a * lv.xy, lv.z));
  let phi = 2.0 * PI * rand();
  let z = (1.0 - rand()) * (1.0 + s.z) - s.z;
  let r = sqrt(clamp(1.0 - z * z, 0.0, 1.0));
  let h = vec3f(r * cos(phi), r * sin(phi), z) + s;
  return normalize(m * vec3f(a * h.xy, max(h.z, 1e-6)));
}
fn shadowing(n: vec3f, l: vec3f, a: f32) -> f32 {
  let c = max(dot(n, l), 1e-4);
  return 2.0 * c / (c + sqrt(a * a + (1.0 - a * a) * c * c));
}

// ---------- fog and clouds ----------
/** Where p is inside a cloud's box: 0..1 across, deep, up. */
fn within(i: u32, p: vec3f) -> vec3f {
  let c = A.clouds[i];
  let q = p - c.at.xyz;
  let v = vec3f((c.turn.x * q.x - c.turn.y * q.z) * c.turn.z, -c.turn.x * q.z - c.turn.y * q.x, q.y);
  let dims = c.tex.yzw;
  return v / (dims / max(dims.x, max(dims.y, dims.z)) * c.at.w) + 0.5;
}
fn cloud_at(i: u32, u: vec3f) -> f32 {                            // 0..1
  let c = A.clouds[i];
  let cell = clamp(u * c.tex.yzw, vec3f(0.5), c.tex.yzw - 0.5);
  return textureSampleLevel(shapes, smooth_edge, vec3f(cell.z, cell.y, c.tex.x + cell.x) / vec3f(textureDimensions(shapes)), 0.0).r;
}
fn fog_at(p: vec3f) -> f32 {                                      // relative to its thickness, at most 1.55
  let at = (axes(p) - axes(A.middle.xyz)) / A.middle.w;
  if (abs(at.x) > 3.8 || abs(at.y) > 3.8) { return 0.0; }
  let edge = 1.0 - smoothstep(1.6, 3.8, length(at * vec3f(1.0, 1.0, 0.6)));
  let thin = exp(-1.7 * max(at.z, 0.0)) * edge;
  if (thin <= 0.0) { return 0.0; }
  return thin * mix(0.45, 1.55, smoothstep(0.3, 0.7, noise(at * vec3f(1.0, 1.0, 2.2), 2.6, 4, 0.5)));
}
fn fog_span(o: vec3f, d: vec3f, far: f32) -> vec2f {
  let s = A.middle.w;
  let lo = A.middle.xyz - vec3f(3.8, 0.25, 3.8) * s; let hi = A.middle.xyz + vec3f(3.8, 2.75, 3.8) * s;
  let k = 1.0 / select(d, vec3f(1e-9), abs(d) < vec3f(1e-9));
  let a = (lo - o) * k; let b = (hi - o) * k;
  let n = min(a, b); let f = max(a, b);
  return vec2f(max(max(n.x, n.y), max(n.z, 0.0)), min(min(f.x, far), min(f.y, f.z)));
}
struct Air { t: f32, kind: i32 };                                 // kind: -1 nothing, 0 fog, otherwise a cloud
/** The first thing in the air this ray bumps into before \`far\`. Each thing is tried apart; the nearest wins. */
fn bump(o: vec3f, d: vec3f, far: f32) -> Air {
  var out = Air(far, -1);
  if (A.fog.x > 0.0) {
    let s = fog_span(o, d, far);
    let most = A.fog.x * 1.55;
    var t = s.x;
    for (var i = 0; i < 64 && s.y > s.x; i++) {
      t -= log(1.0 - rand()) / most;
      if (t >= s.y) { break; }
      if (rand() * 1.55 < fog_at(o + d * t)) { out = Air(t, 0); break; }
    }
  }
  for (var i = 0u; i < u32(A.studio.w); i++) {
    let a = within(i, o);
    let s = box_span(a, within(i, o + d) - a, out.t);
    if (s.y <= s.x) { continue; }
    let k = within(i, o + d) - a; let most = A.clouds[i].turn.w;
    var t = s.x;
    for (var j = 0; j < 160; j++) {
      t -= log(1.0 - rand()) / most;
      if (t >= s.y) { break; }
      if (rand() < cloud_at(i, a + k * t)) { out = Air(t, i32(i) + 1); break; }
    }
  }
  return out;
}
fn box_span(a: vec3f, b0: vec3f, far: f32) -> vec2f {
  let b = select(b0, vec3f(1e-9), abs(b0) < vec3f(1e-9));
  let t0 = -a / b; let t1 = (1.0 - a) / b;
  let n = min(t0, t1); let f = max(t0, t1);
  return vec2f(max(max(n.x, n.y), max(n.z, 0.0)), min(min(f.x, far), min(f.y, f.z)));
}
/** How much light the air lets through; right on average. */
fn clear_air(o: vec3f, d: vec3f, far: f32) -> f32 {
  var left = 1.0;
  if (A.fog.x > 0.0) {
    let s = fog_span(o, d, far);
    let most = A.fog.x * 1.55;
    var t = s.x;
    for (var i = 0; i < 64 && s.y > s.x; i++) {
      t -= log(1.0 - rand()) / most;
      if (t >= s.y) { break; }
      left *= 1.0 - fog_at(o + d * t) / 1.55;
    }
  }
  for (var i = 0u; i < u32(A.studio.w); i++) {
    let a = within(i, o); let k = within(i, o + d) - a;
    let s = box_span(a, k, far);
    if (s.y <= s.x) { continue; }
    var t = s.x;
    for (var j = 0; j < 160; j++) {
      t -= log(1.0 - rand()) / A.clouds[i].turn.w;
      if (t >= s.y) { break; }
      left *= 1.0 - cloud_at(i, a + k * t);
      if (left < 0.05) { if (rand() < 0.5) { return 0.0; } left *= 2.0; }
    }
  }
  return left;
}
struct Marched { left: f32, at: f32, kind: i32 };
/** The air along a camera ray in small steps: what it lets through, and one spot where light is scattered towards the camera. */
fn march(o: vec3f, d: vec3f, far: f32) -> Marched {
  var ids: array<u32, 16>; var spans: array<vec2f, 16>; var from_: array<vec3f, 16>; var along: array<vec3f, 16>;
  var n = 0u;
  for (var i = 0u; i < u32(A.studio.w) && n < 16u; i++) {
    let a = within(i, o); let k = within(i, o + d) - a; let s = box_span(a, k, far);
    if (s.y > s.x) { ids[n] = i; spans[n] = s; from_[n] = a; along[n] = k; n++; }
  }
  var mist = vec2f(BIG, 0.0);
  if (A.fog.x > 0.0) { let s = fog_span(o, d, far); if (s.y > s.x) { mist = s; } }
  let mist_step = max((mist.y - mist.x) / 32.0, 0.1);
  var out = Marched(1.0, 0.0, -1);
  var t = mist.x;
  for (var k = 0u; k < n; k++) { t = min(t, spans[k].x); }
  let shake = rand();
  var sum = 0.0;
  for (var iter = 0; iter < 400 && out.left > 0.004; iter++) {
    var step = BIG; var next = BIG;
    for (var k = 0u; k < n; k++) {
      if (t >= spans[k].y - 1e-4) { continue; }
      if (t < spans[k].x - 1e-4) { next = min(next, spans[k].x); continue; }
      step = min(step, A.clouds[ids[k]].at.w * 0.011); next = min(next, spans[k].y);
    }
    if (t < mist.y - 1e-4) { if (t < mist.x - 1e-4) { next = min(next, mist.x); } else { step = min(step, mist_step); next = min(next, mist.y); } }
    if (next >= BIG) { break; }
    if (step >= BIG) { t = next; continue; }
    step = max(min(step, next - t), 1e-3);
    let at = t + step * fract(shake + f32(iter) * 0.618034);
    var thick = 0.0; var kind = -1; 
    if (at >= mist.x && at <= mist.y) { thick = A.fog.x * fog_at(o + d * at); kind = 0; }
    for (var k = 0u; k < n; k++) {
      if (at < spans[k].x || at > spans[k].y) { continue; }
      let c = cloud_at(ids[k], from_[k] + along[k] * at) * A.clouds[ids[k]].turn.w;
      thick += c;
      if (c > 0.0 && rand() * thick < c) { kind = i32(ids[k]) + 1; }
    }
    if (thick > 0.0) {
      let part = out.left * (1.0 - exp(-thick * step));
      sum += part; out.left -= part;
      if (rand() * sum < part) { out.at = t + step * rand(); out.kind = kind; }
    }
    t += step;
  }
  return out;
}
fn henyey(c: f32, g: f32) -> f32 {                                // times 4 pi
  let k = max(1.0 + g * g - 2.0 * g * c, 1e-4);
  return (1.0 - g * g) / (k * sqrt(k));
}
fn onward(d: vec3f, g: f32) -> vec3f {
  let s = (1.0 - g * g) / (1.0 - g + 2.0 * g * rand());
  let c = clamp((1.0 + g * g - s * s) / (2.0 * g), -1.0, 1.0);
  let r = sqrt(max(1.0 - c * c, 0.0)); let phi = 2.0 * PI * rand();
  return normalize(basis(d) * vec3f(r * cos(phi), r * sin(phi), c));
}

/** Stained glass heaped up like leaves (scene.ts): the share of light each face scatters in its colour. The rest goes through as it is. */
const HEAPED = 0.4;
/** Other glass: how much of a texel's cover is lit colour, so glass shows against the dark too. The rest tints what is behind. */
const BODY = 0.6;

// ---------- light that comes straight from the sun and the lamps ----------
fn reaches(o: vec3f, d: vec3f, far: f32) -> vec3f {
  var left = vec3f(1.0);
  var tmin = 0.0;
  passed = array<vec2i, 2>(vec2i(-1), vec2i(-1));
  for (var i = 0; i < 32; i++) {
    let m = meet(o, d, tmin, far, true);
    if (m.q < 0) { break; }
    let b = u32(m.q) * 32u;
    let kind = u32(quads[b + 24u]);
    if (kind == SOLID) { return vec3f(0.0); }
    if (kind == WATER) { left *= vec3f(0.62, 0.86, 0.92); }
    else {
      let s = quad_texel(m);
      if (kind == GLASS) {
        if (s.a > 0.85) { return vec3f(0.0); }
        if (quads[b + 30u] > 0.0) { left *= 1.0 - HEAPED * (1.0 - s.rgb); }
        else { left *= s.rgb * s.a + 1.0 - s.a; }
      } else if (s.a > 0.5) { return vec3f(0.0); }
    }
    tmin = max(m.t - 1e-4, 0.0);                                  // two panes that touch both count
    passed[1] = passed[0]; passed[0] = vec2i(m.q, cell_index(m.cell));
  }
  if (plain_hit(o, d) < far) { return vec3f(0.0); }
  if (A.fog.x > 0.0 || A.studio.w > 0.0) { left *= clear_air(o, d, far); }
  return left;
}
fn sun_dir(x: vec2f) -> vec3f {
  let r = sqrt(x.x) * E(29u); let phi = 2.0 * PI * x.y;
  let m = basis(E3(0u));
  return normalize(E3(0u) + m[0] * r * cos(phi) + m[1] * r * sin(phi));
}

struct Lamp { d: vec3f, far: f32, light: vec3f };
/** One lamp, chosen by how much it could matter here: from those nearby, and a few of all the others. */
fn choose_lamp(p: vec3f, n: vec3f, any_side: bool) -> Lamp {
  var total = 0.0; var pick = 0u; var pw = 0.0; var share = 1.0;
  let count_all = U.lshape.w;
  let cc = vec3i(floor(p / LCELL));
  if (all(cc >= vec3i(0)) && all(cc < vec3i(U.lshape.xyz))) {
    let c = vec3u(cc);
    let key = (c.x * U.lshape.y + c.y) * U.lshape.z + c.z;
    let s = lindex[key]; let count = lindex[key + 1u] - s; let m = min(count, 16u);
    for (var k = 0u; k < m; k++) {
      var j = s + k;
      if (count > m) { j = s + min(u32(rand() * f32(count)), count - 1u); }
      let i = lindex[U.image.w + j];
      let l = lights[i * 2u].xyz - p; let d2 = dot(l, l);
      if (d2 > 256.0) { continue; }
      let w = lamp_weight(i, l, d2, n, any_side) * f32(count) / f32(m);
      total += w;
      if (rand() * total < w) { pick = i; pw = w; share = f32(count) / f32(m); }
    }
  }
  let far = min(count_all, 6u);
  for (var k = 0u; k < far; k++) {
    let i = min(u32(rand() * f32(count_all)), count_all - 1u);
    let l = lights[i * 2u].xyz - p; let d2 = dot(l, l);
    if (d2 <= 256.0) { continue; }
    let w = lamp_weight(i, l, d2, n, any_side) * f32(count_all) / f32(far);
    total += w;
    if (rand() * total < w) { pick = i; pw = w; share = f32(count_all) / f32(far); }
  }
  if (total <= 0.0 || pw <= 0.0) { return Lamp(vec3f(0.0, 1.0, 0.0), 0.0, vec3f(0.0)); }
  // a spot on the lamp's ball, 0.15 in radius
  let l = lights[pick * 2u].xyz - p; let dist = length(l);
  let m = basis(l / dist);
  let r = 0.15 * sqrt(rand()); let phi = 2.0 * PI * rand();
  let at = l + (m[0] * cos(phi) + m[1] * sin(phi)) * r;
  let d2 = max(dot(at, at), 0.0225);
  return Lamp(at / sqrt(dot(at, at)), sqrt(dot(at, at)), lights[pick * 2u + 1u].xyz * E(26u) * 0.75 * share * total / (pw * d2));
}
fn lamp_weight(i: u32, l: vec3f, d2: f32, n: vec3f, any_side: bool) -> f32 {
  let c = dot(l, n) / sqrt(d2 + 1e-9);
  let col = lights[i * 2u + 1u].xyz;
  return (col.x + col.y + col.z) * select(select(0.0, max(c, 0.0) + 0.05, c > -0.1), 1.0, any_side) / (d2 + 0.05);
}

fn calm(c: vec3f, bounce: u32) -> vec3f {                         // Cycles' limit on indirect light
  let sum = c.x + c.y + c.z;
  return select(c, c * 24.0 / sum, bounce > 0u && sum > 24.0);
}
/** Light on its way from the sun and from a lamp, waiting to hear whether anything is in between. There is one place that looks, so the shader stays small. */
struct Waiting { o: vec3f, d: vec3f, far: f32, light: vec3f };
var<private> waiting: array<Waiting, 2>;
var<private> pending: bool;
fn direct(s: Skin, spots: vec2f, thr: vec3f, p: vec3f, n: vec3f, ng: vec3f, v: vec3f, shiny: bool) {
  let sun = sun_dir(spots);
  waiting[0] = Waiting(p + ng * select(-NEAR, NEAR, dot(ng, sun) > 0.0), sun, BIG, thr * shade(s, n, ng, v, sun, shiny, false) * E3(3u));
  waiting[1].light = vec3f(0.0);
  if (U.lshape.w > 0u) {
    let l = choose_lamp(p, n, any(s.through > vec3f(0.0)));
    if (l.far > 0.0) { waiting[1] = Waiting(p + ng * select(-NEAR, NEAR, dot(ng, l.d) > 0.0), l.d, l.far - 0.01, thr * shade(s, n, ng, v, l.d, shiny, true) * l.light); }
  }
  pending = true;
}

/** The preset's haze over whatever the camera sees (haze() in blender_scene.py): light, and how much is left. */
fn haze(p: vec3f, d: vec3f) -> vec4f {
  if (E(34u) <= 0.0) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  let z = dot(p - C3(0u), C3(9u)); let span = E(33u) - E(32u);
  let u = clamp((z - E(32u)) / span, 0.0, 1.0);
  let height = clamp((p.y - E(35u)) / E(36u), 0.0, 1.0);
  var amount = pow(max(u, 1e-6), 1.6) * E(34u) * (1.0 - 0.55 * height);
  let beyond = max(z - E(33u), 0.0) / (1.4 * span);
  let most = select(min(E(34u) * 5.0, 1.0), 1.0, A.fog.x > 0.0);
  amount += (1.0 - amount) * (1.0 - exp(-beyond * beyond)) * most;
  return vec4f((E3(9u) + E3(12u) * (p6(max(dot(d, E3(0u)), 0.0)) * 0.35)) * amount, 1.0 - amount);
}

struct Seen { col: vec3f, air: vec3f, alb: vec3f, nrm: vec3f, depth: f32, clear: f32, opacity: f32 };
/** Where the air sends light to the camera: a spot, the way the ray went, how much, and what is there (-1: nothing). */
struct Spot { o: vec3f, d: vec3f, thr: vec3f, kind: i32 };
var<private> spot: Spot;

fn path(origin: vec3f, direction: vec3f) -> Seen {
  var o = origin; var d = direction;
  var thr = vec3f(1.0);
  var out = Seen(vec3f(0.0), vec3f(0.0), vec3f(1.0), vec3f(0.0), 1e5, 1.0, 1.0);
  var camera = true;                // straight from the camera, perhaps through clear things
  var diffuse_ray = false; var glossy_ray = false; var sees_sun = false; var last = false;
  var in_air = false;               // the light belongs to the air, not to the surface behind it
  var bounce = 0u; var soft = 0u; var hard = 0u; var bent = 0u; var foggy = 0u;
  var event = -1; var weight = 0.0;
  var lit = 0u; var done = false;
  pending = false;
  let volumes = A.fog.x > 0.0 || A.studio.w > 0.0;
  var noted = false; var panes = 0u;
  for (var step = 0; step < 96; step++) {
    if (pending) {
      pending = false;
      for (var k = 0; k < 2; k++) {
        let w = waiting[k];
        if (!any(w.light > vec3f(0.0))) { continue; }
        let light = calm(w.light * reaches(w.o, w.d, w.far), lit);
        if (in_air) { out.air += light; } else { out.col += light; }
      }
    }
    if (done || (step >= 48 && !in_air)) {                          // then once more, for the light scattered in the air
      if (in_air || weight <= 0.0 || spot.kind < 0) { break; }
      in_air = true; done = false; camera = false; last = false;
      o = spot.o; d = spot.d; thr = spot.thr * weight; event = spot.kind;
      bounce = 0u; soft = 0u; hard = 0u; bent = 0u; foggy = 0u;
    }
    lit = bounce;
    if (event >= 0) {                                               // light scattered in fog or a cloud
      if (last) { done = true; continue; }
      let g = select(0.25, 0.6, event == 0);
      if (event == 0) { thr *= A.fog.yzw; }
      event = -1;
      let s = sun_dir(vec2f(rand(), rand()));
      waiting[0] = Waiting(o, s, BIG, thr * E3(3u) * 0.25 * henyey(dot(d, s), g));
      waiting[1].light = vec3f(0.0);
      if (U.lshape.w > 0u) {
        let l = choose_lamp(o, vec3f(0.0, 1.0, 0.0), true);
        if (l.far > 0.0) { waiting[1] = Waiting(o, l.d, l.far - 0.01, thr * l.light * 0.25 * henyey(dot(d, l.d), g)); }
      }
      pending = true;
      d = onward(d, g);
      bounce++; foggy++;
      diffuse_ray = false; glossy_ray = false; sees_sun = false;
      last = f32(foggy) > A.rules.z || f32(bounce) > A.rules.w;
      continue;
    }
    let m = meet(o, d, 0.0, BIG, false);
    var t = m.t; var kind = 99u;
    if (m.q >= 0) { kind = u32(quads[u32(m.q) * 32u + 24u]); }
    let tg = plain_hit(o, d);
    if (tg < t) { t = tg; kind = select(GROUND, OCEAN, U.ground.y == 2.0); }
    if (A.floor.w >= 0.0 && abs(d.y) > 1e-7) {
      let tf = (A.middle.y - 0.004 - o.y) / d.y;
      let r = A.middle.w * 3.8;
      if (tf > NEAR && tf < t && all(abs((o + d * tf - A.middle.xyz).xz) < vec2f(r))) { t = tf; kind = FLOOR; }
    }
    if (volumes && camera) {
      let e = march(o, d, min(t, 1e5));
      let part = (thr.x + thr.y + thr.z) * (1.0 - e.left);
      weight += part;
      if (e.kind >= 0 && rand() * weight < part) { spot = Spot(o + d * e.at, d, thr * (1.0 - e.left) / part, e.kind); }
      thr *= e.left;
    } else if (volumes) {
      let e = bump(o, d, min(t, 1e5));
      if (e.kind >= 0) { o += d * e.t; event = e.kind; continue; }
    }

    if (kind == 99u) {
      if (camera && E(44u) > 0.0) { out.opacity = 1.0 - (thr.x + thr.y + thr.z) / 3.0; if (!noted) { out.alb = vec3f(0.0); } done = true; continue; }
      var light = sky(d, false) * select(1.0, E(23u), diffuse_ray);
      if (glossy_ray && A.floor.w != -1.0) { light = A.studio.rgb; }
      if (sees_sun && dot(d, E3(0u)) > 1.0 / sqrt(1.0 + E(29u) * E(29u))) { light += E3(3u) / (E(29u) * E(29u)); }
      light = calm(thr * light, max(bounce, 1u) - 1u);
      if (in_air) { out.air += light; } else { out.col += light; }
      done = true;
      continue;
    }

    let p = o + d * t;
    let v = -d;
    if (camera && out.depth >= 1e5) { out.depth = t; }
    var n: vec3f; var back = false; var s = vec4f(1.0);
    var emit = 0.0;
    var skin = Skin(vec3f(0.0), 0.8, vec3f(0.0), 0.032, vec3f(0.0), 0.0, 0.0, 0.0, 1.5, 1.0);
    if (kind >= GROUND) {
      n = vec3f(0.0, select(-1.0, 1.0, d.y < 0.0), 0.0);
      if (kind == GROUND) { let e = texel(u32(U.ground.z), p.x - floor(p.x), p.z - floor(p.z)); s = vec4f(e.rgb * U.ground_tint.rgb, 1.0); skin.rough = 0.95; }
      if (kind == OCEAN) { s = vec4f(0.012, 0.075, 0.105, 1.0); skin.rough = 0.06; skin.f0 = 0.02037; }
    } else {
      let b = u32(m.q) * 32u;
      n = qv(b, 3u) * select(1.0, -1.0, m.back); back = m.back;
      s = quad_texel(m);
      emit = quads[b + 21u];
      if (emit > 0.0 && quads[b + 26u] == 1.0) { emit *= clamp((dot(s.rgb, vec3f(0.4, 0.4, 0.2)) - 0.2) / 0.3, 0.0, 1.0); }
      skin.rough = quads[b + 28u]; skin.metallic = quads[b + 29u];
    }
    let ng = n;
    if (camera && kind != FLOOR) { let h = haze(p, d); out.air += thr * h.rgb; thr *= h.a; }

    // things a ray passes straight through
    if ((kind == CUTOUT || kind == LEAVES) && s.a <= 0.5) { o = p + d * NEAR; continue; }
    let heaped = kind == GLASS && quads[u32(m.q) * 32u + 30u] > 0.0;
    if (kind == GLASS && s.a <= 0.85) {
      let f = fresnel(dot(d, n), 1.45);                                           // rays go straight through, so the far side reflects no more than the near one
      var pick = vec2f(rand(), rand());
      if (camera && panes < 2u) { let e = even(4u); pick.y = select(e.x, e.y, panes == 1u); panes++; }      // evenly spread, or glass looks grainy
      if (diffuse_ray || pick.x >= f) {
        let body = select(BODY * s.a, HEAPED, heaped);
        if (pick.y >= body) {                                                     // the others are shaded like a leaf, below
          if (!heaped) { let tint = s.a * (1.0 - BODY); thr *= s.rgb * tint + 1.0 - tint; }
          o = p + d * NEAR; continue;
        }
      } else {
        if (last || diffuse_ray) { done = true; continue; }                       // no caustics
        let h = microfacet(n, v, 0.0009);
        d = reflect(d, h); if (dot(d, ng) <= 0.0) { d = reflect(d, ng); }
        o = p + ng * NEAR; camera = false; diffuse_ray = false; glossy_ray = true; sees_sun = true;
        bounce++; hard++;
        last = f32(hard) > A.rules.y || f32(bounce) > A.rules.w;
        continue;
      }
    }

    if (kind == FLOOR) {
      let unit = axes(p - A.middle.xyz) / A.middle.w;
      var fade = rand();
      if (camera) { fade = even(5u).x; }                                          // evenly spread, or the far floor looks grainy
      if (fade < smoothstep(1.2, 3.6, length(unit))) { o = p + d * NEAR; continue; }
      let k = A.floor.w;                                                          // perfectly even: no stains, no bumps
      s = vec4f(A.floor.rgb, 1.0);
      skin.rough = 0.44 - 0.36 * k;
      let level = 0.3 + 0.7 * k;
      skin.f0 = min(0.08 * level, 0.9); skin.coat = min(k * 1.6, 1.0); skin.coat_rough = 0.26 - 0.24 * k; skin.coat_ior = 1.5 + 0.9 * k;
    }
    if (kind == WATER || kind == OCEAN) { n = ripples(p, n, select(0.35, 0.5, kind == OCEAN)); if (dot(n, v) <= 0.0) { n = ng; } }
    else if (kind == SOLID && A.rules.x > 0.0 && !diffuse_ray) { n = rounded(p, ng, m); if (dot(n, v) <= 0.0) { n = ng; } }

    if (!noted) { noted = true; out.nrm = n; out.alb = select(s.rgb, vec3f(1.0), emit > 0.0 || kind == WATER) * thr; }
    var spots = vec2f(rand(), rand()); var way = vec2f(rand(), rand());
    if (bounce == 0u) { spots = even(1u); way = even(2u); }
    let shiny = !diffuse_ray;                                       // no caustics: after a soft bounce, mirrors do nothing
    if (kind == WATER) {
      let base = s.rgb * 0.35 + vec3f(0.10, 0.34, 0.42);
      skin.f0 = 0.02037; skin.rough = 0.04;
      let h = microfacet(n, v, 0.0016);
      let eta = select(1.333, 1.0 / 1.333, back);
      let f = select(0.0, fresnel(dot(v, h), eta), shiny);
      skin.diffuse = 0.15 * base;
      if (last) { done = true; continue; }
      direct(skin, spots, thr * (1.0 - f), p, n, ng, v, false);
      camera = false; bounce++;
      let pick = rand();
      if (pick < f) {
        d = reflect(d, h); if (dot(d, ng) <= 0.0) { d = reflect(d, ng); }
        o = p + ng * NEAR; hard++; glossy_ray = true; diffuse_ray = false; sees_sun = true;
      } else if (shiny && rand() < 0.85) {
        let r = refract(d, h, 1.0 / eta);
        if (dot(r, r) < 0.5) { done = true; continue; }
        thr *= sqrt(base); d = normalize(r);
        o = p - ng * NEAR; bent++; glossy_ray = false; diffuse_ray = false; sees_sun = true;
      } else {
        thr *= base * select(0.15, 1.0, shiny); d = spread(n, way);
        if (dot(d, ng) <= 0.0) { done = true; continue; }
        o = p + ng * NEAR; soft++; glossy_ray = false; diffuse_ray = true; sees_sun = false;
      }
      last = hard > u32(A.rules.y) || bent > 8u || soft > U.grid.w || bounce > u32(A.rules.w);
      continue;
    }

    if (kind == GLASS) { skin.rough = 0.25; skin.f0 = 0.04; }
    if (emit > 0.0) {
      let light = calm(thr * s.rgb * emit, max(bounce, 1u) - 1u);
      if (in_air) { out.air += light; } else { out.col += light; }
    }
    if (last) { done = true; continue; }
    skin.whole = 1.0 - skin.metallic; skin.metal = s.rgb * skin.metallic; skin.diffuse = s.rgb * skin.whole;
    var bend = 0.0;
    if (kind == LEAVES || heaped || (kind == GLASS && s.a <= 0.85)) { bend = 0.35; skin.through = s.rgb * 1.5 * bend; skin.whole = 0.65; skin.diffuse *= 0.65; }
    direct(skin, spots, thr, p, n, ng, v, shiny);

    // where the light it passes on comes from
    camera = false; bounce++;
    let nv = max(dot(n, v), 1e-3);
    var coat = 0.0; var clear = 0.0; var metal = vec3f(0.0);
    let e = shine_table(nv, skin.rough);
    if (shiny) {
      let f = pow((skin.coat_ior - 1.0) / (skin.coat_ior + 1.0), 2.0);
      let ce = shine_table(nv, skin.coat_rough);
      coat = skin.coat * (f * ce.x + ce.y);
      clear = (1.0 - coat) * skin.whole * (skin.f0 * e.x + e.y);
      metal = (1.0 - coat) * (skin.metal * e.x + skin.metallic * e.y);
    }
    let under = select(1.0, (1.0 - coat) * (1.0 - clear / max((1.0 - coat), 1e-3)), shiny);
    let w_soft = max(skin.diffuse.r, max(skin.diffuse.g, skin.diffuse.b)) * under;
    let w_metal = max(metal.r, max(metal.g, metal.b));
    let w_back = max(skin.through.r, max(skin.through.g, skin.through.b));
    let sum = w_soft + w_metal + w_back + coat + clear;
    if (sum <= 1e-5) { done = true; continue; }
    let pick = rand() * sum;
    if (pick < w_soft + w_back) {
      let behind = pick >= w_soft;
      thr *= select(skin.diffuse * under / max(w_soft, 1e-6), skin.through / max(w_back, 1e-6), behind) * sum;
      let side = select(1.0, -1.0, behind);
      d = spread(n * side, way);
      if (dot(d, ng) * side <= 0.0) { done = true; continue; }
      o = p + ng * NEAR * side; soft++; glossy_ray = false; diffuse_ray = true; sees_sun = false;
    } else {
      let is_coat = pick >= w_soft + w_back + w_metal + clear;
      let is_metal = pick < w_soft + w_back + w_metal;
      let rough = select(skin.rough, skin.coat_rough, is_coat); let a = max(rough * rough, 1e-4);
      let h = microfacet(n, v, a);
      d = reflect(d, h);
      if (dot(d, ng) <= 0.0 || dot(d, n) <= 0.0) { done = true; continue; }
      let g = shadowing(n, d, a); let c = clamp(dot(v, h), 0.0, 1.0);
      if (is_metal) { thr *= (skin.metal + (skin.metallic - skin.metal) * p5(1.0 - c)) * (1.0 + skin.metal * (1.0 / max(e.x + e.y, 0.1) - 1.0)) * (1.0 - coat) * g * sum / w_metal; }
      else if (is_coat) { thr *= skin.coat * fresnel(c, skin.coat_ior) * g * sum / coat; }
      else { thr *= (1.0 - coat) * skin.whole * fresnel(c, ior_of(skin.f0)) * g * sum / clear; }
      o = p + ng * NEAR; hard++; glossy_ray = true; diffuse_ray = false; sees_sun = a <= NARROW;
    }
    last = soft > U.grid.w || hard > u32(A.rules.y) || bounce > u32(A.rules.w);
    if (bounce > 1u) {                                              // faint paths may end early
      let keep = clamp(sqrt(max(thr.r, max(thr.g, thr.b))), 0.05, 1.0);
      if (rand() >= keep) { done = true; continue; }
      thr /= keep;
    }
  }
  return out;
}

/** Neither infinite nor "not a number". Compilers may leave out tests like x != x, but not this one. */
fn sound(v: vec3f) -> bool { return all((bitcast<vec3u>(v) & vec3u(0x7F800000u)) != vec3u(0x7F800000u)); }

/** Cycles' Blackman-Harris pixel filter (1.5, so 3 pixels from end to end), closely. */
fn in_pixel() -> vec2f {
  let e = even(0u);
  let r = 0.4156 * sqrt(-2.0 * log(1.0 - e.x * 0.9985)); let phi = 2.0 * PI * e.y;
  return 0.5 + r * vec2f(cos(phi), sin(phi));
}

@compute @workgroup_size(8, 8)
fn main_cycles(@builtin(global_invocation_id) gid: vec3u) {
  let x = U.tile.x + gid.x;
  let y = U.tile.y + gid.y;
  let width = U.image.x; let height = U.image.y;
  if (x >= width || y >= height) { return; }
  rng = mix_bits(mix_bits(mix_bits(U.image.z) ^ (y * width + x)) ^ U.tile.z);
  pixel_seed = mix_bits(mix_bits(U.image.z) ^ (y * width + x));
  let at = in_pixel(); let lens = even(3u);
  let sx = (2.0 * (f32(x) + at.x) / f32(width) - 1.0) * C(12u);
  let sy = (1.0 - 2.0 * (f32(y) + at.y) / f32(height)) * C(12u) * f32(height) / f32(width);
  let aim = C3(9u) + C3(3u) * sx + C3(6u) * sy;
  let focus = C3(0u) + aim * C(14u);
  let r = sqrt(lens.x) * C(13u);
  let phi = lens.y * 2.0 * PI;
  let o = C3(0u) + C3(3u) * r * cos(phi) + C3(6u) * r * sin(phi);
  spot = Spot(vec3f(0.0), vec3f(0.0), vec3f(0.0), -1);
  let res = path(o, normalize(focus - o));
  // One value that is not a number spoils the whole picture: the smoothing spreads it and the exposure is measured over everything.
  // Graphics cards differ in when they make one, so the sample is dropped.
  let sane = sound(res.col) && sound(res.air) && sound(res.alb) && sound(res.nrm) && sound(vec3f(res.depth, res.opacity, 0.0));
  var c = select(vec3f(0.0), res.col, sane);
  var lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  if (lum > 60.0) { c *= 60.0 / lum; lum = 60.0; }
  let air = select(vec3f(0.0), res.air, sane); let alb = select(vec3f(1.0), res.alb, sane); let nrm = select(vec3f(0.0), res.nrm, sane);
  let at_ = ((y - U.tile.w) * width + x) * 17u;
  let l = log(1.0 + lum);
  accum[at_] += c.x; accum[at_ + 1u] += c.y; accum[at_ + 2u] += c.z;
  accum[at_ + 3u] += alb.x; accum[at_ + 4u] += alb.y; accum[at_ + 5u] += alb.z;
  accum[at_ + 6u] += nrm.x; accum[at_ + 7u] += nrm.y; accum[at_ + 8u] += nrm.z;
  accum[at_ + 9u] += log(1.0 + select(1e5, res.depth, sane));
  accum[at_ + 10u] += l; accum[at_ + 11u] += l * l;
  accum[at_ + 12u] += air.x; accum[at_ + 13u] += air.y; accum[at_ + 14u] += air.z;
  accum[at_ + 15u] += select(0.95, 1.0, sane);                       // gpu.ts reads from this whether the card did its work
  accum[at_ + 16u] += select(1.0, res.opacity, sane);
}
`,th=`// An edge-aware a-trous filter over the light, guided by surface colour, direction and distance (first made for post.py).
struct Uniforms { width: u32, height: u32, samples: f32, step: i32 };
@group(0) @binding(0) var<uniform> U: Uniforms;
@group(0) @binding(1) var<storage, read> accum: array<f32>;             // 17 per pixel, see tracer.wgsl
@group(0) @binding(2) var<storage, read_write> guide: array<vec4f>;     // colour + distance, direction; then the smoothed air
@group(0) @binding(3) var<storage, read> src: array<vec4f>;             // light, variance
@group(0) @binding(4) var<storage, read_write> dst: array<vec4f>;

fn S(p: u32, i: u32) -> f32 { return accum[p * 17u + i] / U.samples; }
fn S3(p: u32, i: u32) -> vec3f { return vec3f(S(p, i), S(p, i + 1u), S(p, i + 2u)); }
fn outside(id: vec3u) -> bool { return id.x >= U.width || id.y >= U.height; }

@compute @workgroup_size(8, 8)
fn prepare(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = id.y * U.width + id.x;
  let colour = S3(p, 3u) + 0.015;
  guide[p * 2u] = vec4f(colour, S(p, 9u));
  guide[p * 2u + 1u] = vec4f(S3(p, 6u), 0.0);
  let mean = S(p, 10u);
  // a lone bright speck is noise: hold it to its neighbours
  var light = S3(p, 0u) / colour;
  var most = 0.0;
  for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
    let q = vec2i(id.xy) + vec2i(i, j);
    if ((i == 0 && j == 0) || any(q < vec2i(0)) || q.x >= i32(U.width) || q.y >= i32(U.height)) { continue; }
    let k = u32(q.y) * U.width + u32(q.x);
    most = max(most, dot(S3(k, 0u) / (S3(k, 3u) + 0.015), vec3f(1.0)));
  } }
  let mine = dot(light, vec3f(1.0));
  if (dot(S3(p, 6u), S3(p, 6u)) > 0.0 && mine > most * 1.6 + 0.02) { light *= (most * 1.6 + 0.02) / mine; }
  dst[p] = vec4f(light, max(S(p, 11u) - mean * mean, 0.0) / max(U.samples - 1.0, 1.0));
}

@compute @workgroup_size(8, 8)
fn smooth_variance(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = vec2i(id.xy);
  let last = vec2i(i32(U.width), i32(U.height)) - 1;
  var sum = 0.0;
  for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
    let q = clamp(c + vec2i(i, j), vec2i(0), last);
    sum += src[q.y * i32(U.width) + q.x].w;
  } }
  let p = id.y * U.width + id.x;
  dst[p] = vec4f(src[p].rgb, sum / 9.0);
}

@compute @workgroup_size(8, 8)
fn filter_light(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = vec2i(id.xy);
  let size = vec2i(i32(U.width), i32(U.height));
  let p = id.y * U.width + id.x;
  let here = src[p];
  let g = guide[p * 2u];
  let n = guide[p * 2u + 1u].xyz;
  let luma = vec3f(0.2126, 0.7152, 0.0722) * g.rgb;
  let l0 = log(1.0 + dot(here.rgb, luma));
  let sig = 2.2 * sqrt(max(here.w, 0.0)) + 1e-3;
  var kernel = array<f32, 3>(0.375, 0.25, 0.0625);
  var total = 0.0;
  var spread = 0.0;
  var light = vec3f(0.0);
  for (var j = -2; j <= 2; j++) { for (var i = -2; i <= 2; i++) {
    let q = c + vec2i(i, j) * U.step;
    if (any(q < vec2i(0)) || any(q >= size)) { continue; }
    let k = u32(q.y * size.x + q.x);
    let s = src[k];
    let turn = n - guide[k * 2u + 1u].xyz;
    let e = abs(log(1.0 + dot(s.rgb, luma)) - l0) / sig + abs(guide[k * 2u].w - g.w) / (0.02 * f32(U.step)) + 12.0 * dot(turn, turn);
    let w = kernel[abs(i)] * kernel[abs(j)] * exp(-e);
    total += w;
    spread += w * w * s.w;
    light += s.rgb * w;
  } }
  dst[p] = select(here, vec4f(light / max(total, 1e-8), spread / max(total * total, 1e-16)), total > 1e-8);
}

// The finished light, haze back on top, and in the fourth number how much is build and how much is see-through.
@compute @workgroup_size(8, 8)
fn finish(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = id.y * U.width + id.x;
  var air = S3(p, 12u);
  if (U.step == 2) { air = guide[2u * U.width * U.height + p].rgb; }
  let c = select(src[p].rgb * guide[p * 2u].rgb, S3(p, 0u), U.step == 0) + air;
  dst[p] = vec4f(c, clamp(S(p, 15u), 0.0, 1.0) + 2.0 * floor(clamp(S(p, 16u), 0.0, 1.0) * 2047.0 + 0.5));
}

// Haze, fog and clouds are smoothed apart from the surfaces behind them, and kept in the last third of \`guide\`.
// How much the air lets through (15) and the distance are free of grain, so they show where the real edges are.
@compute @workgroup_size(8, 8)
fn air_start(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = id.y * U.width + id.x;
  let c = vec2i(id.xy); let last = vec2i(i32(U.width), i32(U.height)) - 1;
  var sum = 0.0; var square = 0.0; var n = 0.0;                      // how grainy it is here
  for (var j = -2; j <= 2; j++) { for (var i = -2; i <= 2; i++) {
    let q = clamp(c + vec2i(i, j), vec2i(0), last); let k = u32(q.y) * U.width + u32(q.x);
    if (abs(S(k, 15u) - S(p, 15u)) > 0.1) { continue; }
    let l = log(0.05 + dot(S3(k, 12u), vec3f(0.2126, 0.7152, 0.0722)));
    sum += l; square += l * l; n += 1.0;
  } }
  dst[p] = vec4f(S3(p, 12u), sqrt(max(square / n - sum * sum / (n * n), 0.0)));
}

@compute @workgroup_size(8, 8)
fn air_filter(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = vec2i(id.xy);
  let size = vec2i(i32(U.width), i32(U.height));
  let p = id.y * U.width + id.x;
  let here = src[p];
  let luma = vec3f(0.2126, 0.7152, 0.0722);
  let l0 = log(0.05 + dot(here.rgb, luma));
  let clear = S(p, 15u); let depth = S(p, 9u);
  var kernel = array<f32, 3>(0.375, 0.25, 0.0625);
  var total = 0.0; var spread = 0.0;
  var light = vec3f(0.0);
  for (var j = -2; j <= 2; j++) { for (var i = -2; i <= 2; i++) {
    let q = c + vec2i(i, j) * U.step;
    if (any(q < vec2i(0)) || any(q >= size)) { continue; }
    let k = u32(q.y * size.x + q.x);
    let s = src[k];
    let e = abs(log(0.05 + dot(s.rgb, luma)) - l0) / (2.5 * max(here.w, s.w) + 0.01)
          + abs(S(k, 15u) - clear) / 0.06 + (1.0 - 0.9 * step(clear, 0.02)) * abs(S(k, 9u) - depth) / (0.06 * f32(U.step));
    let w = kernel[abs(i)] * kernel[abs(j)] * exp(-e);
    total += w; spread += w * w * s.w * s.w;
    light += s.rgb * w;
  } }
  dst[p] = vec4f(light / total, sqrt(spread) / total);
}

@compute @workgroup_size(8, 8)
fn air_keep(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = id.y * U.width + id.x;
  guide[2u * U.width * U.height + p] = src[p];
  dst[p] = src[p];
}
`;const nh=[[64,64],[128,64],[128,128],[256,128]],rh=(/Android|iPhone|iPad/.test(globalThis.navigator?.userAgent??``)?96:256)<<20,ih=[`prepare`,`smooth_variance`,`filter_light`,`finish`,`air_start`,`air_filter`,`air_keep`];var ah=class extends Error{},oh=class extends ah{};function sh(e){let[t,n]=[...nh].reverse().find(([t,n])=>t*n*e<=60)??nh[0];return{w:t,h:n,most:Math.max(Math.min(Math.floor(200/(t*n*e)),4096),1)}}var ch=class e{note;card;lost=``;device;tracer;steps;layout;perPixel=0;name=``;constructor(e,t){this.note=e,this.card=t}get alive(){return!this.lost}close(){this.device.destroy()}static async open(t=()=>void 0,n=`high-performance`){let r=new e(t,n);return await r.start(),r}async start(){if(!navigator.gpu)throw new ah(`This browser can't use the graphics card (WebGPU). Use an up-to-date Chrome or Edge, and turn on hardware acceleration: the home screen shows how`);let e=await navigator.gpu.requestAdapter({powerPreference:this.card});if(!e)throw new ah(`No usable graphics card was found. Update its driver, or turn on hardware acceleration: the home screen shows how`);let{maxBufferSize:t,maxStorageBufferBindingSize:n}=e.limits,r=await e.requestDevice({requiredLimits:{maxBufferSize:t,maxStorageBufferBindingSize:n}});this.device=r,this.lost=``,this.clouds=this.none=null,this.perPixel=0,r.lost.then(e=>{this.device===r&&(this.lost=e.message.replace(/\.$/,``)||`it stopped answering`)});let i=async(e,t,n)=>r.createComputePipelineAsync({layout:n,compute:{module:r.createShaderModule({code:e}),entryPoint:t}}),a=[`uniform`,`read-only-storage`,`storage`,`read-only-storage`,`storage`];this.layout=r.createBindGroupLayout({entries:a.map((e,t)=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:e}}))});let o=r.createPipelineLayout({bindGroupLayouts:[this.layout]}),[s,...c]=await Promise.all([i(`${dm}
${eh}`,`main_cycles`,`auto`),...ih.map(e=>i(th,e,o))]);this.tracer=s,this.steps=Object.fromEntries(ih.map((e,t)=>[e,c[t]]));let{vendor:l,architecture:u,description:d}=e.info;this.name=d||[l,u].filter(Boolean).join(` `)||`graphics card`}async render(...e){try{return await this.attempt(!1,...e)}catch(t){if(!(t instanceof oh))throw t;this.note(`${t.message}. Trying again in smaller steps`);let n=this.device;await this.start(),n.destroy();try{return await this.attempt(!0,...e)}catch(e){throw e instanceof oh?new ah(`${e.message} (${this.name}). Update the graphics driver, restart the browser and try a smaller picture`):e}}}clouds=null;none=null;extraGroup(e,t){let n=this.device,r=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST;if(e.shapes&&!this.clouds){let{sizes:t,cells:i}=e.shapes,a=e=>Math.max(...t.map(t=>t[e])),o=n.createTexture({size:[a(2),a(1),t.reduce((e,t)=>e+t[0],0)],dimension:`3d`,format:`r8unorm`,usage:r}),s=0;t.forEach(([e,t,r],a)=>{n.queue.writeTexture({texture:o,origin:[0,0,s]},i[a],{bytesPerRow:r,rowsPerImage:t},[r,t,e]),s+=e}),this.clouds=o}return this.none??=n.createTexture({size:[1,1,1],dimension:`3d`,format:`r8unorm`,usage:r}),n.createBindGroup({layout:this.tracer.getBindGroupLayout(1),entries:[{buffer:t},(e.shapes&&this.clouds||this.none).createView(),n.createSampler({magFilter:`linear`,minFilter:`linear`})].map((e,t)=>({binding:t,resource:e}))})}async attempt(e,t,n,r,i,a,o,s,c,l,u,d){let f=u.misty,p=this.device,m=[],h=Math.min(p.limits.maxStorageBufferBindingSize,p.limits.maxBufferSize),g=(e,t)=>{let n=p.createBuffer({size:Math.max(Math.ceil(e/4)*4,16),usage:t});return m.push(n),n},_=e=>{if(e.byteLength>h)throw new ah(`This build is too large for the graphics card`);let t=g(e.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST);return p.queue.writeBuffer(t,0,e),t};p.pushErrorScope(`validation`),p.pushErrorScope(`out-of-memory`);let v=null,y={light:new Float32Array(i*a*3),build:new Float32Array(i*a),alpha:new Float32Array(i*a)};try{let m=i*17*4,v=Math.floor(Math.min(h,rh)/m),b=v>=a?a:v-64;if(b<64)throw new ah(`The picture is too wide for this graphics card`);let x=Math.min(b+64,a),S=x*i,C=t.grid,w=new Uint32Array(Math.ceil(C.data.length/2));new Uint16Array(w.buffer).set(C.data);let T=g(x*m,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),E=/* @__PURE__ */ new ArrayBuffer(368),D=new Float32Array(E),O=new Uint32Array(E);D.set(r),D.set(n,16),O.set([C.w,C.h,C.l,o,...t.brickSize,t.texRes,...t.lightCells,t.lightCount],64),D.fill(0,76,88),O.set([i,a,c,t.lightStarts],88);let k=g(E.byteLength+16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);p.queue.writeBuffer(k,0,E);let A=[k,_(w),_(t.bricks),_(t.pal),_(t.quads),_(t.tex),_(t.lights),_(t.lightIndex),T],j=g(u.numbers.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);p.queue.writeBuffer(j,0,u.numbers);let M=this.tracer,ee=this.extraGroup(u,j),N=p.createBindGroup({layout:M.getBindGroupLayout(0),entries:A.map((e,t)=>({binding:t,resource:{buffer:e}}))}),P=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC,F=g(S*(f?48:32),P),I=g(S*16,P),L=g(S*16,P),R=g(S*16,GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ),z=s*Math.ceil(a/b),B=0;for(let t=0;t<a;t+=b){let n=Math.min(t+b,a),r=Math.max(t-32,0),o=Math.min(n+32,a),c=p.createCommandEncoder();c.clearBuffer(T),p.queue.submit([c.finish()]);for(let t=0;t<s;t++){let{w:n,h:a,most:s}=e||!this.perPixel?{w:nh[0][0],h:nh[0][1],most:e?1:8}:sh(this.perPixel),c=performance.now(),l=0;for(let e=r;e<o;e+=a)for(let c=0;c<i;c+=n){p.queue.writeBuffer(k,E.byteLength,new Uint32Array([c,e,t,r]));let u=p.createCommandEncoder(),d=u.beginComputePass();if(d.setPipeline(M),d.setBindGroup(0,N),d.setBindGroup(1,ee),d.dispatchWorkgroups(Math.ceil(Math.min(n,i-c)/8),Math.ceil(Math.min(a,o-e)/8)),d.end(),p.queue.submit([u.finish()]),++l>=s&&(l=0,await p.queue.onSubmittedWorkDone(),this.lost))break}if(await p.queue.onSubmittedWorkDone(),this.perPixel=Math.max((performance.now()-c)/((o-r)*i),1e-7),this.lost)throw new oh(`The graphics card stopped: ${this.lost}`);d?.(++B,z)}let u=l&&s>1,m=[],h=(e,t,n,a)=>{let c=p.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=/* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(16));m.push(c),l.setUint32(0,i,!0),l.setUint32(4,o-r,!0),l.setFloat32(8,s,!0),l.setInt32(12,a,!0),p.queue.writeBuffer(c,0,l);let u=p.createCommandEncoder(),d=u.beginComputePass();return d.setPipeline(this.steps[e]),d.setBindGroup(0,p.createBindGroup({layout:this.layout,entries:[c,T,F,t,n].map((e,t)=>({binding:t,resource:{buffer:e}}))})),d.dispatchWorkgroups(Math.ceil(i/8),Math.ceil((o-r)/8)),d.end(),p.queue.submit([u.finish()]),n},g=I,_=L,v=(e,t)=>{h(e,g,_,t),[g,_]=[_,g]};if(u&&f){v(`air_start`,1);for(let e of[1,2,4,8])v(`air_filter`,e);v(`air_keep`,1)}if(u){v(`prepare`,1),v(`smooth_variance`,1);for(let e of[1,2,4,8])v(`filter_light`,e)}v(`finish`,u?f?2:1:0);let x=p.createCommandEncoder(),S=(t-r)*i*16,C=(n-t)*i*16;x.copyBufferToBuffer(g,S,R,0,C),p.queue.submit([x.finish()]),await R.mapAsync(GPUMapMode.READ,0,C);let w=new Float32Array(R.getMappedRange(0,C));for(let e=0;e<w.length;e++)Number.isFinite(w[e])||(w[e]=0);for(let e=0,n=t*i;e<w.length;e+=4,n++){y.light[n*3]=w[e],y.light[n*3+1]=w[e+1],y.light[n*3+2]=w[e+2];let t=w[e+3],r=Math.min(Math.floor(t/2),2047);y.build[n]=Math.min(t-r*2,1),y.alpha[n]=r/2047}R.unmap(),m.forEach(e=>e.destroy())}}catch(e){v=e}finally{m.forEach(e=>e.destroy())}let[b,x]=await Promise.all([p.popErrorScope(),p.popErrorScope()]).catch(()=>[null,null]);if(this.lost)throw new oh(`The graphics card stopped: ${this.lost}`);if(b)throw new ah(`The graphics card ran out of memory. Use a smaller picture or a smaller build`);if(x)throw new ah(`The graphics card could not finish: ${x.message.split(`
`)[0].slice(0,160)}`);if(v)throw v;let S=function(e,t,n){let r=0,i=0,a=0;for(let e of t)r+=e;for(let t of e)t>i&&(i=t);for(let e of n)e>.5&&a++;let o=r/t.length;return o>.94?o<.955?`none of the results were usable`:a&&!(i>0)?`no light arrived`:``:`only ${Math.round((o||0)*100)}% of the picture was worked out`}(y.light,y.build,y.alpha);if(S)throw new oh(`The graphics card gave an empty picture: ${S}`);return y}};const lh=4294967296,uh=3.654152885361009,dh=.00492867323399,eg=2**52;let tg=null;var ng=class{s=[0,0,0,0];inc;hi=0;lo=0;spare=null;constructor(e){let[t,n,r,i,a,o,s,c]=function(e){let t=0x43b0d7e5,n=e=>(e=(e^t)>>>0,t=Math.imul(t,0x931e8875)>>>0,((e=Math.imul(e,t)>>>0)^e>>>16)>>>0),r=(e,t)=>{let n=Math.imul(0xca01f9dd,e)-Math.imul(0x4973f715,t)>>>0;return(n^n>>>16)>>>0},i=[e>>>0,0,0,0].map(n);for(let e=0;e<4;e++)for(let t=0;t<4;t++)e!==t&&(i[t]=r(i[t],n(i[e])));let a=0x8b51f9dd;return Array.from({length:8},(e,t)=>{let n=(i[t%4]^a)>>>0;return a=Math.imul(a,0x58f38ded)>>>0,((n=Math.imul(n,a)>>>0)^n>>>16)>>>0})}(e);this.inc=[(s<<1|1)>>>0,(c<<1|s>>>31)>>>0,(a<<1|c>>>31)>>>0,(o<<1|a>>>31)>>>0],this.step(),this.add([r,i,t,n]),this.step()}add(e){let t=0;for(let n=0;n<4;n++){let r=this.s[n]+e[n]+t;this.s[n]=r>>>0,t=+(r>=lh)}}step(){let e=this.s,t=[0,0,0,0,0,0,0,0];for(let n=0;n<8;n++){let r=e[n>>1]>>>(n&1)*16&65535,i=0;for(let e=0;n+e<8;e++){let a=r*rg[e]+t[n+e]+i;t[n+e]=a&65535,i=Math.floor(a/65536)}}for(let n=0;n<4;n++)e[n]=t[n*2]+t[n*2+1]*65536>>>0;this.add(this.inc)}next(){this.step();let[e,t,n,r]=this.s,i=(e^n)>>>0,a=(t^r)>>>0,o=r>>>26,s=o&31,[c,l]=o&32?[a,i]:[i,a];this.lo=s?(c>>>s|l<<32-s)>>>0:c,this.hi=s?(l>>>s|c<<32-s)>>>0:l}word(){if(this.spare!==null){let e=this.spare;return this.spare=null,e}return this.next(),this.spare=this.hi,this.lo}random=()=>(this.next(),(this.hi*2097152+(this.lo>>>11))/0x20000000000000);uniform(e,t){return e+(t-e)*this.random()}integer(e,t){let n=t-e;if(n<=1)return e;let r=BigInt(this.word())*BigInt(n);if(Number(r&4294967295n)<n){let e=(0xffffffff-(n-1))%n;for(;Number(r&4294967295n)<e;)r=BigInt(this.word())*BigInt(n)}return e+Number(r>>32n)}choose(e,t){if(e>1e4&&t>Math.floor(e/50)){let n=new Int32Array(e);for(let t=0;t<e;t++)n[t]=t;for(let r=e-1;r>=e-t;r--){let e=this.integer(0,r+1),t=n[r];n[r]=n[e],n[e]=t}return n.slice(e-t)}let n=/* @__PURE__ */ new Set;for(let r=e-t;r<e;r++){let e=this.integer(0,r+1);n.add(n.has(e)?r:e)}return Int32Array.from(n)}normal(e=0,t=1){let{k:n,w:r,f:i}=function(){if(tg)return tg;let e=/* @__PURE__ */ new Float64Array(256),t=/* @__PURE__ */ new Float64Array(256),n=/* @__PURE__ */ new Float64Array(256),r=e=>Math.exp(-.5*e*e),i=dh/r(uh),a=uh,o=uh;e[0]=uh/i*eg,e[1]=0,t[0]=i/eg,t[255]=uh/eg,n[0]=1,n[255]=r(uh);for(let i=254;i>=1;i--)a=Math.sqrt(-2*Math.log(dh/a+r(a))),e[i+1]=a/o*eg,o=a,n[i]=r(a),t[i]=a/eg;return tg={k:e,w:t,f:n}}();for(;;){this.next();let{hi:a,lo:o}=this,s=o&255,c=o>>>8&1,l=(a>>>9)%2**20*lh+(((a&511)<<23|o>>>9)>>>0),u=l*r[s]*(c?-1:1);if(l<n[s])return e+t*u;if(s===0)for(;;){let n=-Math.log1p(-this.random())/uh,r=-Math.log1p(-this.random());if(r+r>n*n)return e+t*(Math.floor(l/256)&1?-(uh+n):uh+n)}if((i[s-1]-i[s])*this.random()+i[s]<Math.exp(-.5*u*u))return e+t*u}}};const rg=[63045,40908,57188,17285,23972,8134,60677,9056],ig=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ag=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],og=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]};function sg(e,t,n,r,i,a=1,o=0,s=0,c=0,l=.88){let u=t*Math.PI/180,d=Math.max(Math.min(n,89),-89)*Math.PI/180,f=[Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d)],p=f.map(e=>-e),m=og(ls(p,[0,1,0])),h=ls(m,p),g=Math.tan(r*Math.PI/360),_=g/i,v=[1/0,1/0,1/0],y=[-1/0,-1/0,-1/0];for(let t=0;t<e.length;t++){let n=t%3,r=e[t];r<v[n]&&(v[n]=r),r>y[n]&&(y[n]=r)}let b=ag(v,y).map(e=>e/2),x=3;for(let t=0;t<8;t++){let t=ig(b,p),n=ig(b,m),r=ig(b,h);x=3;let i=i=>{for(let a=0;a<e.length;a+=3){let o=e[a],s=e[a+1],c=e[a+2];i(o*m[0]+s*m[1]+c*m[2]-n,o*h[0]+s*h[1]+c*h[2]-r,o*p[0]+s*p[1]+c*p[2]-t)}};i((e,t,n)=>{x=Math.max(x,Math.abs(e)/(g*l)-n,Math.abs(t)/(_*l)-n)});let a=1/0,o=-1/0,s=1/0,c=-1/0;i((e,t,n)=>{let r=e/(n+x)/g,i=t/(n+x)/_;a=Math.min(a,r),o=Math.max(o,r),s=Math.min(s,i),c=Math.max(c,i)}),b=ag(ag(b,m,(a+o)/2*g*x),h,(s+c)/2*_*x)}x/=a;let S=ag(b,f,x);if(S[1]<1.6&&(S[1]=1.6,p=og(us(b,S)),m=og(ls(p,[0,1,0])),h=ls(m,p)),(o||s)&&(S=ag(ag(S,m,o*2*g*x),h,s*2*_*x))[1]<1.6&&(S[1]=1.6),c){let e=c*Math.PI/180,t=m,n=h;m=ag(t.map(t=>t*Math.cos(e)),n,Math.sin(e)),h=ag(n.map(t=>t*Math.cos(e)),t,-Math.sin(e))}return{pos:S,right:m,up:h,forward:p,dist:x,tx:g}}var cg=new URL(`clouds-oPhT4INt.bin`,import.meta.url).href;const lg=[0,1,2,3],ug=[4,5],dg={few:[[-.8,.42,1.9,.3,lg],[.84,.18,1.6,.34,lg],[-.95,-.78,.3,.34,lg],[.92,-.88,-.4,.3,lg]],around:[[-.88,.22,2.2,.4,lg],[.9,.36,2.4,.42,lg],[-.3,-.1,2.6,.44,ug],[.4,-.14,2.2,.44,ug],[-.96,-.4,.9,.36,lg],[.98,-.34,.8,.34,lg],[-.5,-.8,.55,.46,ug],[.52,-.84,.5,.46,ug],[.02,-.92,.7,.5,ug],[-.92,-.98,-.75,.4,lg],[.96,-1.02,-.7,.36,lg]]};let e_=null;const Q=(e,t)=>[e[0][0]*t[0]+e[0][1]*t[1]+e[0][2]*t[2],e[1][0]*t[0]+e[1][1]*t[1]+e[1][2]*t[2],e[2][0]*t[0]+e[2][1]*t[1]+e[2][2]*t[2]];function t_([[e,t,n],[r,i,a],[o,s,c]]){let l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=1/(e*l+t*u+n*d);return[[l*f,(n*s-t*c)*f,(t*a-n*i)*f],[u*f,(e*c-n*o)*f,(n*r-e*a)*f],[d*f,(t*o-e*s)*f,(e*i-t*r)*f]]}const n_=[[.6274019247222364,.3292919717550018,.0433061035227623],[.06909548973926082,.9195442812673948,.01136022899334431],[.016393709088163212,.08802816239790062,.8955781285139364]],r_=[[.856627153315983,.0951212405381588,.0482516061458583],[.137318972929847,.761241990602591,.101439036467562],[.11189821299995,.0767994186031903,.811302368396859]],i_=[[1.1270925333936221,-.11060838320782625,-.01649147756044863],[-.14132874673902096,1.1578419481512885,-.0164914775604487],[-.14132874673902096,-.11060838320782605,1.2517501660063797]],a_=t_(n_),o_=t_(r_),s_=[.2589235355689848,.6104985346066525,.13057792982436284],c_=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],l_=(e,t)=>[t(e[0]),t(e[1]),t(e[2])];function u_(e,t,n){let r=e=>{let r=Math.max(...e),i=t(e),a=r-Math.min(...e)-t([r-e[0],r-e[1],r-e[2]])+i;return n?a+(i-a)*Math.min(Math.max(i,0)**.08,1):a},i=Math.max(0,-Math.min(...e)),a=[e[0]+i,e[1]+i,e[2]+i],o=r(e),s=r(a),c=s>o?o/Math.max(s,1e-30):1;return[a[0]*c,a[1]*c,a[2]*c]}const d_=e=>c_(e,s_),e1=e=>c_(Q(n_,e),s_),t1=10/16.5,n1=.18**(1/2.4),r1=(e,t)=>((2.4*e)**-1.5*((2.4*e/t)**1.5-1))**(-1/1.5),i1=-r1(t1,n1),a1=r1(.3939393939393939,1-n1),o1=e=>{let t=e<t1?i1:a1,n=2.4*(e-t1)/t;return t*n/(1+n**1.5)**(1/1.5)+n1};function s1([e,t,n]){let r=Math.max(e,t,n),i=r-Math.min(e,t,n);if(i<=0)return 0;let a=(r===e?(t-n)/i:r===t?2+(n-e)/i:4+(e-t)/i)/6;return a-Math.floor(a)}var c1=class{n;t;constructor(e,t){this.n=e,this.t=new Float32Array(e*e*e*3);for(let n=0,r=0;n<e;n++)for(let i=0;i<e;i++)for(let a=0;a<e;a++,r+=3)this.t.set(t(n/(e-1),i/(e-1),a/(e-1)),r)}read(e,t,n,r,i=0){let{n:a,t:o}=this,s=a-1.0001,c=a*3,l=a*c;e=Math.min(Math.max(e*(a-1),0),s),t=Math.min(Math.max(t*(a-1),0),s),n=Math.min(Math.max(n*(a-1),0),s);let u=e|0,d=t|0,f=n|0,p=e-u,m=t-d,h=n-f,g=u*l+d*c+f*3,_=3,v=c+3,y=h,b=m,x=p;p>=m?m>=h?(_=l,v=l+c,y=p,b=m,x=h):(p>=h?(_=l,v=l+3,y=p,b=h):(_=3,v=l+3,y=h,b=p),x=m):p>=h?(_=c,v=l+c,y=m,b=p,x=h):m>=h&&(_=c,v=c+3,y=m,b=h,x=p);for(let e=0;e<3;e++)r[i+e]=o[g+e]*(1-y)+o[g+_+e]*(y-b)+o[g+v+e]*(b-x)+o[g+l+c+3+e]*x}};const l1=((e,t)=>e.map(e=>[0,1,2].map(n=>e[0]*t[0][n]+e[1]*t[1][n]+e[2]*t[2][n])))(t_([[.636953506785074,.1446191846692331,.1688558539228734],[.262698338956556,.6780087657728165,.0592928952706273],[0,.028073135847557,1.0608272349505707]]),[[.7053968501,.1640413283,.08101774865],[.2801307241,.8202066415,-.1003373656],[-.1037815116,-.07290725703,1.265746519]]),u1=t_(l1),d1=e=>(Math.log2(Math.max(e,1e-30))+12.47393)/24.9999988117,e0=e=>2**(e*24.9999988117-12.47393),t0=e=>.18*2**(25*e-10);let n0=null,r0=null;const i0=[.2126,.7152,.0722],a0=(e,t)=>e[t]*i0[0]+e[t+1]*i0[1]+e[t+2]*i0[2];function o0(e,t,n,r,i=!1){let a=0,o=0,s=(e,t)=>{a+=e*Math.log(t+.004),o+=e};for(let a=0,o=0;a<n;a++)for(let c=0;c<t;c++,o++){let l=Math.max(a0(e,o*3),0);if(!r)s(Math.exp(-(((c/t-.5)/.3)**2)-((a/n-.5)/.3)**2),l);else{let e=r[o];if(!i||e>.995)e>.5&&s(1,l/e);else if(e>.02)for(let t=7;t<=12;t++)s(s0[t]*e**t*(1-e)**(12-t),l/(t/12))}}return o?x((.2/Math.max(Math.exp(a/o)-.004,1e-4))**.75,.3,5):1}const s0=[1,12,66,220,495,792,924,792,495,220,66,12,1];function c0(e,t,n,r,i,a,o){for(let t=0;t<e.length;t++)e[t]=Math.max(e[t],0)*i||0;let s=a>0?function(e,t,n,r){let i=new Float32Array(e.length),a=!1;for(let t=0;t<e.length;t+=3){let n=Math.max(e[t],e[t+1],e[t+2]);if(n>1){a=!0;for(let r=0;r<3;r++)i[t+r]=Math.min(e[t+r]*(n-1)/n,12)}}if(!a)return null;let o=new Float32Array(e.length),s=[1,8,28,56,70,56,28,8,1].map(e=>e/256);for(let[e,a]of[[240,.5],[90,.3],[36,.2]]){let c=Math.max(Math.floor(t/(e*2)),1),l=Math.floor(t/c),u=Math.floor(n/c),d=new Float32Array(l*u*3);for(let e=0;e<u*c;e++)for(let n=0;n<l*c;n++){let r=(e*t+n)*3,a=(Math.floor(e/c)*l+Math.floor(n/c))*3;for(let e=0;e<3;e++)d[a+e]+=i[r+e]/(c*c)}for(let e of[!0,!1]){let t=new Float32Array(d.length);for(let n=0;n<u;n++)for(let r=0;r<l;r++)for(let i=-4;i<=4;i++){let a=(e?x(n+i,0,u-1)*l+r:n*l+x(r+i,0,l-1))*3,o=(n*l+r)*3,c=s[i+4];t[o]+=d[a]*c,t[o+1]+=d[a+1]*c,t[o+2]+=d[a+2]*c}d=t}let f=(e,t)=>Array.from({length:e},(e,n)=>{let r=x((n+.5)/c-.5,0,t-1),i=Math.floor(r);return[i,Math.min(i+1,t-1),r-i]}),p=f(t,l),m=a*.35*r;f(n,u).forEach(([e,n,r],i)=>{for(let a=0;a<t;a++){let[s,c,u]=p[a];for(let f=0;f<3;f++){let p=e=>d[(e*l+s)*3+f]*(1-u)+d[(e*l+c)*3+f]*u;o[(i*t+a)*3+f]+=(p(e)*(1-r)+p(n)*r)*m}}})}return o}(e,t,n,a):null;if(s)for(let t=0;t<e.length;t++)e[t]+=s[t]*(o?o[t/3|0]:1);if(o)for(let t=0;t<o.length;t++){let n=o[t]>.002?1/o[t]:0;for(let r=0;r<3;r++)e[t*3+r]*=n}{let t=e=>2**(-10+16*e),n=e=>(Math.log2(Math.max(e,1e-9))- -10)/16,r=r0??=new c1(65,(e,n,r)=>function(e){n0??={view:new c1(57,(e,t,n)=>function(e){let t=Q(r_,u_(e,d_,!1)),n=s1(t),r=l_(t,e=>o1(Math.min(Math.max((Math.log2(Math.max(e,1e-30)/.18)+10)/16.5,0),1))**2.4),i=s1(r)-n,a=n+.4*(i>.5?i-1:i<-.5?i+1:i),o=Math.max(...r),s=Math.min(...r),c=e=>{let t=a*6+e,n=t-6*Math.floor(t/6);return s+(o-s)*Math.min(Math.max(Math.abs(n-3)-1,0),1)};return l_(u_(Q(a_,Q(i_,[c(0),c(4),c(2)])),e1,!0),e=>Math.min(Math.max(e,0),1)**(1/2.4))}(Q(l1,[t0(e),t0(t),t0(n)]))),fitted:new c1(37,(e,t,n)=>l_(Q(u1,u_(Q(l1,[t0(e),t0(t),t0(n)]),d_,!1)),e=>Math.min(Math.max(d1(e),0),1)))};let t=(e,t)=>{let n=l_(Q(u1,t),d1),r=[0,0,0];return e.read(n[0],n[1],n[2],r),r},n=Q(r_,Q(l1,l_(t(n0.fitted,Q(n_,e)),e0))),r=l_(n,e=>(d1(e)-.4)*1.4+.4),i=r[0]*.2126+r[1]*.7152+r[2]*.0722;return l_(t(n0.view,Q(o_,l_(r,e=>e0(i+.95*(e-i))))),e=>(e**=2.4)<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)}([t(e),t(n),t(r)]));for(let t=0;t<e.length;t+=3)r.read(n(e[t]),n(e[t+1]),n(e[t+2]),e,t)}let c=(r.contrast??.28)-.28,l=(r.saturation??.93)+.2+(r.vibrance??.14)*.5,{shadow_tint:u,high_tint:d}=r;for(let t=0;t<e.length;t+=3){let n=a0(e,t),r=1+c*(1-n)*(2*n-1),i=e[t]*r*(u[0]*(1-n)+d[0]*n),a=e[t+1]*r*(u[1]*(1-n)+d[1]*n),o=e[t+2]*r*(u[2]*(1-n)+d[2]*n),s=i*i0[0]+a*i0[1]+o*i0[2];e[t]=x(s+(i-s)*l,0,1),e[t+1]=x(s+(a-s)*l,0,1),e[t+2]=x(s+(o-s)*l,0,1)}return e}const l0=(e,t,n,r)=>(((e/n-.5)**2+(t/r-.5)**2)*2)**1.6;function u0(e,t,n,r){let i=new b(t,n);for(let a=0;a<t*n;a++){let t=r?r[a]<1/255?0:r[a]:1;t>0&&(i.data[a*4]=e[a*3]*255,i.data[a*4+1]=e[a*3+1]*255,i.data[a*4+2]=e[a*3+2]*255,i.data[a*4+3]=t*255)}return i}function d0(e,t,n,r,{x:i,y:a,size:o}={x:.5,y:.5,size:1}){let s=Math.max(o,1+2*Math.abs(i-.5),1+2*Math.abs(a-.5)),c=Math.max(n/e,r/t)*s,l=Math.max(Math.round(Math.min(n/c,e)),1),u=Math.max(Math.round(Math.min(r/c,t)),1),d=x(Math.floor(e/2-i*n/c),0,e-l),f=x(Math.floor(t/2-a*r/c),0,t-u);return[d,f,d+l,f+u]}function ev(e,t,n,r,i,a=0,o=0,s=0){let c=new b(r,i),l=function(e){let t=null;return()=>{if(t!==null){let e=t;return t=null,e}let n=Math.sqrt(-2*Math.log(1-e())),r=2*Math.PI*e();return t=n*Math.sin(r),n*Math.cos(r)}}(S(s));for(let s=0,u=0;s<r*i;s++){let d=t&&n?t[s]:1,f=Math.floor(s/r),p=a?1-a*l0(s-f*r,f,r,i):1,m=o?l()*.011*o:0;for(let t=0;t<3;t++,u++)c.data[s*4+t]=x((d<1?e[u]*d+n[u]*(1-d):e[u])*p+m,0,1)*255;c.data[s*4+3]=255}return c}const tv=new Set(Y.plants),nv=new Set(Y.soil),rv=/* @__PURE__ */ new Set([...Y.soil,...Y.rock]),iv=e=>tv.has(e)||/(_leaves|_tulip|_sapling)$/.test(e),av=(e,t)=>e.map((e,n)=>n>0&&t(e.split(`[`)[0]));function ov(e,t,n,r=!1){let{w:i,h:a,l:o}=e;if(!(n=Math.min(Math.trunc(n),a-1)))return e;if(n<0){let t=Math.min(-n,64),r=new ca(i,a+t,o);for(let n=0;n<i;n++)r.data.set(e.data.subarray(e.index(n,0,0),e.index(n+1,0,0)),r.index(n,t,0));return r}let s=av(t,iv),c=av(t,e=>nv.has(e)),l=e.crop([0,n,0],[i,a-n,o]),u=/* @__PURE__ */ new Map,d=[];for(let t=0;t<i;t++)for(let r=0;r<o;r++){let i=l.index(t,0,r);for(let a=n-1;a>=0&&!l.data[i];a--){let n=e.data[e.index(t,a,r)];n&&!s[n]&&(l.data[i]=n)}let a=l.data[i];c[a]&&u.set(a,(u.get(a)??0)+1);let f=!1;for(let e=0;e<l.h&&!f;e++)f=!!l.data[i+e*o];f||d.push(i)}if(r&&d.length&&d.length<=.5*i*o&&u.size){let[e]=[...u].sort((e,t)=>t[1]-e[1])[0];for(let t of d)l.data[t]=e}return l}const sv=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4,cv=Y.finishes.map(([e,t])=>[new RegExp(e),t]),lv=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function uv(e,[t,n,r],i){let a=e;for(let[e,o,s]of[[r,1,e=>e*r],[n,r,e=>Math.floor(e/r)*n*r+e%r],[t,n*r,e=>e]]){let t=new Int32Array(a.length),n=a.length/e;for(let r=0;r<n;r++){let n=s(r),c=0;for(let t=0;t<Math.min(i,e);t++)c+=a[n+t*o];for(let r=0;r<e;r++)r+i<e&&(c+=a[n+(r+i)*o]),r-i-1>=0&&(c-=a[n+(r-i-1)*o]),t[n+r*o]=c}a=t}return a}function dv(e,t,n,r=t){let i=e=>[0,1,2].map(t=>e[1]*e[3+t]+.5*(e[6+t]+e[9+t])*e[23]),a=i(r),o=i(t),s=e.map(e=>sv(e*255)),c=(a[0]+a[1]+a[2])/3;return{paint:s.map((e,t)=>Math.min((e*1.25+.004)/(Math.max(c,.001)*n)*(a[t]/Math.max(o[t],.001)),.85)),studio:s.map(e=>Math.min(e*.7/n,4))}}async function ey(e,t,n,r=!1){let i={...Y.presets[n.preset],...n.look},{width:a,height:o,samples:s}=n,c=n.draft?2:4,l=function(e){let{grid:t,build:[n,r,i]}=e,a=e=>{let a=r-e,o=n*a*i>5e6,s=[],c=[],l=(e,n,r)=>t.data[t.index(e,n,r)]!==0;if(o)for(let t=0;t<n;t++)for(let n=0;n<i;n++){let i=e,a=r-1;for(;i<r&&!l(t,i,n);)i++;if(i!==r){for(;!l(t,a,n);)a--;s.push(t,i,n),c.push(t,a,n)}}else for(let a=0;a<n;a++)for(let n=e;n<r;n++)for(let e=0,r=t.index(a,n,0);e<i;e++,r++)t.data[r]&&s.push(a,n,e);let u=new Int32Array(s.length+c.length);return u.set(s),u.set(c,s.length),u},o=a(e.floor);o.length||(o=a(0));let s=o.length/3,c=Int32Array.from({length:Math.min(s,2e4)},(e,t)=>t);if(s>2e4){let e=[-1,1].flatMap(e=>[0,1,2].map(t=>{let n=0;for(let r=1;r<s;r++)(o[r*3+t]-o[n*3+t])*e>0&&(n=r);return n}));c=Int32Array.from([...new ng(0).choose(s,2e4),...e])}let l=new Float64Array(c.length*24),u=0;for(let e of c)for(let t=0;t<8;t++)l[u++]=o[e*3]+(t>>2),l[u++]=o[e*3+1]+(t>>1&1),l[u++]=o[e*3+2]+(t&1);return l}(t),u=sg(l,n.yaw,n.pitch??i.pitch??4,n.fov,a/o,n.zoom,n.pan_x,n.pan_y,n.roll),d=e=>e*Math.PI/180,f=d(n.sun_angle??n.yaw+i.sun_off),p=d(n.sun_height??i.sun_elev),m=Math.max(...t.build),h=function(e,t){let n=ig(t.pos,t.forward),r=new Float64Array(e.length/3);for(let i=0;i<r.length;i++)r[i]=e[i*3]*t.forward[0]+e[i*3+1]*t.forward[1]+e[i*3+2]*t.forward[2]-n;return r.sort()}(l,u),g=C(h,4),_=C(h,45),v=Math.max(C(h,97),g+8),y=n.backdrop!==null||r,{build:[S,w,T]}=t,E=Float32Array.from([Math.sin(f)*Math.cos(p),Math.sin(p),Math.cos(f)*Math.cos(p),...i.sun,...i.zenith,...i.horizon,...i.glow,...i.cloud,...i.fog,i.clouds,i.stars,i.ambient,i.haze*n.fog*.22/Math.max(m,24),Math.max(u.dist-m*.55,0),i.lights,0,1,i.sun_size??.012,i.leaf_light??0,1,g,v,(i.haze_max??0)*n.fog,t.floor,Math.max(w*.7,12),i.pixel_filter??0,i.water_depth??1,i.water_body??0,0,0,S,T,+!!y,0,0,0]),D=Math.max(_,3),O=Math.max(Math.abs(1-g/D)/Math.max(g,1),Math.abs(1-v/D)/v,.12/D),k=Float32Array.from([...u.pos,...u.right,...u.up,...u.forward,u.tx,i.blur_limit*2*u.tx/O*n.dof,D]),A=n.bloom*(i.bloom_scale??1),j=n.grain??i.grain??1,M=y?n.backdrop===null?function(e,t,n){let r=n.horizon.map(e=>x(e,0,1)**(1/2.2)),i=new Float32Array(e*t*3);for(let e=0;e<i.length;e++)i[e]=r[e%3];return i}(a,o,i):typeof n.backdrop==`string`?((e,t,n,r)=>e.startsWith(`#`)?lm(t,n,r,e):um[e][1](t,n,r))(n.backdrop,a,o,1):function(e,t,n,r){let i=new b(e.w,e.h).fill(0,0,0).over(e).crop(d0(e.w,e.h,t,n,r)).resize(t,n),a=new Float32Array(t*n*3);for(let e=0;e<t*n;e++)for(let t=0;t<3;t++)a[e*3+t]=i.data[e*4+t]/255;return a}(n.backdrop,a,o,n.place):null,ee=E.slice(),N=n.backdrop!==null&&(typeof n.backdrop!=`string`||n.backdrop.startsWith(`#`)),P=i.exposure*n.exposure*(M&&N&&n.lit?function(e,t,n,r,i){let a=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],o=(r>>1)*n,s=(e,n)=>{let r=[0,0,0],i=Math.max(Math.floor((n-e)/4e4),1),a=0;for(let o=e;o<n;o+=i,a++)for(let e=0;e<3;e++)r[e]+=sv(t[o*3+e]*255);return r.map(e=>e/Math.max(a,1))},c=s(0,o),l=s(o,n*r),u=c.map((e,t)=>(e+l[t])/2),d=e=>{let t=a(e)+.002,n=e.map(e=>(e+.002)/t),r=Math.min(.85,.7/Math.max(Math.max(...n)-1,.001));return n.map(e=>1+(e-1)*r)},f=(t,n,r)=>{let i=a(e.subarray(t,t+3));for(let a=0;a<3;a++)e[t+a]=e[t+a]*(1-r)+i*n[a]*r};return f(6,d(c),.9*i),f(9,d(l),.9*i),f(3,d(u),.8*i),x((a(u)/.2)**(.6*i),.4,1.2)}(E,M,a,o,n.lit):1),F=n.air?function(e,t,n,r,i){let a=new ng(i),[o,s,c]=t.build,l=[o/2,s/2,c/2],u=Math.max(Math.hypot(o,c)/2,s/2),d=[],f=e=>ig(e,n.forward)-ig(n.pos,n.forward),p=Math.max(f(l),u*.5),m=(e,t,n)=>{d.push({shape:e[a.integer(0,e.length)],at:t,width:n,turn:a.uniform(0,2*Math.PI),flip:a.random()<.5})};if(e===`sea`){for(let[e,t,n]of[[.75,7,1],[1.5,11,1.3],[2.6,15,1.7],[4.2,18,2.4]])for(let r=0;r<t;r++){let i=(r+a.random()*.7)/t*2*Math.PI,o=e*u*a.uniform(.88,1.12),s=[l[0]+Math.cos(i)*o,-n*u*.09*a.uniform(.6,1.3),l[2]+Math.sin(i)*o];f(s)>n*u*.6&&m(e<3||r%3?ug:lg,s,n*u)}return d}for(let[t,i,o,s,c]of dg[e]??[]){let e=Math.max(p+o*u,p*.35),l=t+a.normal(0,.05),d=i+a.normal(0,.05),f=s*2*n.tx*e;m(c,ag(ag(ag(n.pos,n.forward,e),n.right,l*n.tx*e),n.up,d*n.tx*e/r),f)}return d}(n.air.clouds,t,u,a/o,1):[],I=F.length?await(e_??=(async()=>function(e){let t=new DataView(e.buffer,e.byteOffset),n=t.getUint16(0,!0),r={sizes:[],cells:[]},i=2+n*6;for(let a=0;a<n;a++){let n=[0,1,2].map(e=>t.getUint16(2+a*6+e*2,!0)),o=n[0]*n[1]*n[2];r.sizes.push(n),r.cells.push(e.subarray(i,i+o)),i+=o}return r}(ln(new Uint8Array(await(await fetch(cg)).arrayBuffer()))))().catch(()=>{throw e_=null,Error(`The clouds couldn't be loaded. Check your internet connection`)})):null,L=n.air?.fog??0,R=y?n.floor:null,z={fog:0,clouds:[],floor:null,soft:!0,draft:n.draft??!1},B=(n,r,i,a,o)=>{let s={numbers:function(e,t,n,r){let i=Math.max(...t.build,8),[a,,o]=t.build,s=Array.from(n.slice(9,12)),c=Math.max(...s)||1,l=/* @__PURE__ */ new Float32Array(788),u=r?e.clouds.slice(0,64):[],d=e.fog>0||u.length>0;l.set([a/2,0,o/2,i,.3*e.fog**1.2/i,...s.map(e=>.9+.1*e/c)]),l.set([...e.floor?.paint??[0,0,0],e.floor?e.floor.shine:e.greys?-2:-1,...e.floor?.studio??[.8,.8,.8],u.length],8),l.set([e.soft&&!e.draft?1:0,e.draft?2:4,e.draft?2:5,e.draft?6:d?14:12],16);let f=0,p=(r?.sizes??[]).map(([e])=>{let t=f;return f+=e,t});return u.forEach((e,t)=>l.set([...e.at,e.width,Math.cos(e.turn),Math.sin(e.turn),e.flip?-1:1,42/e.width,p[e.shape],...r.sizes[e.shape]],20+t*12)),l}(n,t,E,n.clouds.length?I:null),shapes:n.clouds.length?I:null,misty:n.fog>0||n.clouds.length>0};return e.render(t,E,k,r,i,c,a,1,!0,s,o)},V=L>0||F.length>0||R!==null,te=null;if(V){let e=Math.max(Math.round(a*Math.max(Math.min(Math.floor(3e4/a),50),10)/100),16),t=Math.max(Math.round(e*o/a),16),r=await B({...z,fog:L,greys:R!==null},e,t,n.draft?8:48);te=o0(r.light,e,t,y?r.alpha:null,L>0)}let H=await B({...z,fog:L,clouds:F,floor:R===null?null:{shine:R,...dv(function(e,t,n){let r=[0,0,0],i=Math.trunc(n*.55)*t;for(let a=i;a<t*n;a++)for(let t=0;t<3;t++)r[t]+=e[a*3+t];let a=r.map(e=>e/Math.max(t*n-i,1)),o=(a[0]+a[1]+a[2])/3;return a.map(e=>x((o+(e-o)*.75)*.92+.012,.03,.86))}(M,a,o),E,te*P,ee)}},a,o,s,n.tick);te??=o0(H.light,a,o,y?H.alpha:null);let ne=c0(H.light,a,o,i,te*P,A,y?H.alpha:null);if(!y)return{image:ev(ne,null,null,a,o,i.vignette??.13,j,1),cutout:null,mask:null};let re=null;if(r&&V){let e=await B(z,a,o,s);re=u0(c0(e.light,a,o,i,te*P,A,e.alpha),a,o,e.alpha)}else r&&(re=u0(ne,a,o,H.alpha));let ie=n.backdrop!==null&&typeof n.backdrop!=`string`;return{image:ev(ne,H.alpha,M,a,o,ie?0:i.vignette??.12,ie?0:j,1),cutout:re,mask:V?null:H.alpha}}var ty=class{data;entries=/* @__PURE__ */ new Map;constructor(e){this.data=e;let t=q(e),n=e.length-22;for(;n>=0&&n>e.length-66e3&&t.getUint32(n,!0)!==0x6054b50;)n--;if(n<0||t.getUint32(n,!0)!==0x6054b50)throw Error(`not a zip`);let r=t.getUint32(n+16,!0),i=new TextDecoder;for(let a=t.getUint16(n+10,!0);a>0&&t.getUint32(r,!0)===33639248;a--){let n=t.getUint16(r+28,!0);this.entries.set(i.decode(e.subarray(r+46,r+46+n)),{method:t.getUint16(r+10,!0),size:t.getUint32(r+20,!0),full:t.getUint32(r+24,!0),at:t.getUint32(r+42,!0)}),r+=46+n+t.getUint16(r+30,!0)+t.getUint16(r+32,!0)}}read(e){let t=this.entries.get(e);if(!t)return null;let n=q(this.data),r=t.at+30+n.getUint16(t.at+26,!0)+n.getUint16(t.at+28,!0),i=this.data.subarray(r,r+t.size);return t.method===0?i:function(e,t){return le(e,{i:2},t&&t.out,t&&t.dictionary)}(i,{out:new Uint8Array(t.full)})}},ny=class{layers;constructor(e){this.layers=e}read(e){for(let t of this.layers){let n=t.read(e);if(n)return n}return null}json(e){let t=this.read(e);return t&&JSON.parse(new TextDecoder().decode(t).replace(/^\uFEFF/,``))}};const ry=e=>Y.presets[e.preset],iy=e=>e.width&&e.height?e.width/e.height:e.aspect||ry(e).aspect||2.39,ay=e=>{let t=ry(e),n=Math.min(Math.max(e.fog3d??t.fog3d??0,0),1),r=e.clouds3d??t.clouds3d??`off`;return n>0||r!==`off`?{fog:n,clouds:r}:null};let oy=null;async function sy(e){let t=e.filter(Boolean),n=t.join(`|`);return t.length?(oy?.key!==n&&(oy={key:n,source:new ny(await Promise.all(t.map(async e=>{let t=await f(e);if(t.length){let e=new Map(await Promise.all(t.filter(e=>/\/assets\/[^/]+\/(blockstates|models|textures\/(block|font))\//.test(e)).map(async e=>[e.slice(e.indexOf(`/assets/`)+1),await l(e)])));return{read:t=>e.get(t)??null}}let n=await l(e);try{return new ty(n)}catch{throw Error(`Not a .jar or .zip file: ${i(e)}`)}})))}),oy.source):null}const cy=e=>sy(e).catch(()=>null);async function ly(e,t=`image/png`){if(t===`image/png`&&e.transparent())return new Blob([ta(e)],{type:t});let n=new OffscreenCanvas(e.w,e.h),r=n.getContext(`2d`);return t!==`image/png`&&(e=new b(e.w,e.h).fill(255,255,255).over(e)),r.putImageData(new ImageData(e.data,e.w,e.h),0,0),n.convertToBlob({type:t,quality:.95})}async function uy(e){if(!e)return null;try{let t=await op(await c(e)),n=new y(t.w,t.h);for(let e=0;e<n.data.length;e++)n.data[e]=t.data[e*4];return n}catch{return null}}var dy=class{log;progress;build=null;scenes=/* @__PURE__ */ new Map;gpu=null;autoSink=null;constructor(e,t){this.log=e,this.progress=t}forget(){this.build=null,this.scenes.clear()}async load(e,t){if(!t.some(Boolean))throw Error(`No Minecraft .jar selected (Settings)`);let n=[e,...t].join(`|`);if(this.build?.key===n)return;this.progress(0,`Loading schematic...`),this.forget(),this.autoSink=null;let r=new lc(await sy(t)),{grid:i,states:a}=function(e,t){return lo(()=>{let n=new to,[,r]=es(ir(so(e)?co(e)[2]:e),n,t),[i]=oo(r),a=ts(i);if(!a)throw new K(`Schematic contains only air`);return{grid:i.crop(...a),states:n.states}})}(await l(e),this.log);this.build={key:n,grid:i,states:a,lib:r},this.log(`Loaded ${i.size.join(`x`)} build, ${a.length-1} block states`)}sink(e){let{grid:t,states:n}=this.build,r=0;return e.sink_mode===`manual`?r=Math.trunc(e.sink):e.sink_mode===`auto`&&(this.autoSink===null&&(this.autoSink=function(e,t){let{w:n,h:r,l:i,data:a}=e;if(r<3)return 0;let o=av(t,e=>nv.has(e)),s=av(t,e=>rv.has(e)),c=new Int32Array(n*i).fill(-1),l=new Uint8Array(n*i);for(let t=0;t<n;t++)for(let n=0;n<i;n++){let u=!0;for(let d=0,f=e.index(t,0,n);d<r;d++,f+=i){let e=a[f];e&&(l[t*i+n]=1),o[e]&&u&&(c[t*i+n]=d),u=!!s[e]}}let u=0,d=0,f=[],p=[];for(let e=0,t=0;e<n;e++)for(let r=0;r<i;r++,t++)c[t]>=0&&f.push(c[t]),l[t]&&(u++,e>0&&e<n-1&&r>0&&r<i-1&&l[t-i]&&l[t+i]&&l[t-1]&&l[t+1]||(d++,c[t]>=0&&p.push(c[t])));let m=p.length<.2*Math.max(d,1)?f:p;if(!m.length)return 0;let h=Array(r).fill(0);for(let e of m)h[e]++;let g=h.indexOf(Math.max(...h));if(h[g]<.25*m.length&&(g=Math.trunc(C(m.sort((e,t)=>e-t),25))),g<=0)return 0;let _=0;for(let t=0;t<n;t++)for(let n=0;n<i;n++)a[e.index(t,g-1,n)]&&_++;return _<.4*u?0:g}(t,n),this.log(this.autoSink?`Underground: hiding ${this.autoSink} layer(s)`:`Underground: none found (use Manual to set the height yourself)`)),r=this.autoSink),Math.min(r,t.h-1)}scene(e){let t=this.scenes.get(e);if(t)return t;this.progress(0,`Building scene...`);let{grid:n,states:r,lib:i}=this.build,a=function(e,t,n){let r=[...t],{w:i,h:a,l:o}=e,s=0;for(let t=0;t<i;t++)for(let n=0;n<o;n++)e.data[e.index(t,0,n)]&&s++;let c=+(a>1&&s>.5*i*o),l=new ca(i,a+2,o);for(let t=0;t<i;t++)for(let n=0;n<a;n++){let r=e.index(t,n,0);l.data.set(e.data.subarray(r,r+o),l.index(t,n,0))}let u=r.map((e,t)=>t?n.block(e):null);if(function(e,t,n,r){let i=n.map(e=>e?.water?1:e?.name===`lava`?2:0),a=/* @__PURE__ */ new Map,{w:o,h:s,l:c,data:l}=e;if(i.some(Boolean))for(let u=0;u<o;u++)for(let o=0;o<s-1;o++)for(let s=0,d=e.index(u,o,0);s<c;s++,d++){let e=l[d],o=i[e];if(!o||o!==i[l[d+c]])continue;let s=a.get(e);if(s===void 0){let i=t[e];if((s=t.push(i.endsWith(`]`)?`${i.slice(0,-1)},covered=true]`:`${i}[covered=true]`)-1)>65535)throw Error(`More than 65535 different block states`);n.push(r.block(t[s])),a.set(e,s)}l[d]=s}}(l,r,u,n),function(e,t,n,r){let i=n.map(e=>!!e&&e.name.endsWith(`stained_glass`)),{data:a}=e;if(!i.some(Boolean))return;let o=[e.w,e.h,e.l],s=[-1,-1,-1],c=0,l=0;for(let t=0;t<e.w;t++)for(let n=0;n<e.h;n++)for(let r=0;r<e.l;r++,c++)i[a[c]]&&(l++,o[0]=Math.min(o[0],t),o[1]=Math.min(o[1],n),o[2]=Math.min(o[2],r),s[0]=Math.max(s[0],t),s[1]=Math.max(s[1],n),s[2]=Math.max(s[2],r));if(l<64)return;let u=o.map((e,t)=>s[t]-e+1),[d,f,p]=u,m=new Int32Array(d*f*p),h=new Int32Array(d*f*p),g=(t,n,r)=>t<0||n<0||r<0||t>=e.w||n>=e.h||r>=e.l?0:a[e.index(t,n,r)],_=t=>{for(let n=0,r=0;n<d;n++)for(let s=0;s<f;s++)for(let c=0;c<p;c++,r++){let l=e.index(n+o[0],s+o[1],c+o[2]);i[a[l]]&&t(r,l,n+o[0],s+o[1],c+o[2])}};_((e,t,r,i,o)=>{let s=n[a[t]].group;m[e]=1;for(let t of[g(r-1,i,o),g(r+1,i,o),g(r,i-1,o),g(r,i+1,o),g(r,i,o-1),g(r,i,o+1)])n[t]?.group!==s&&h[e]++});let v=uv(m,u,3),y=uv(h,u,3),b=new Uint8Array(m.length),x=[];for(m.forEach((e,t)=>{e&&v[t]>=64&&y[t]>=300&&y[t]>=2.5*v[t]&&(b[t]=1,x.push(t))});x.length;){let e=x.pop(),t=e%p,n=Math.floor(e/p)%f,r=Math.floor(e/(f*p));for(let e=Math.max(r-1,0);e<=Math.min(r+1,d-1);e++)for(let r=Math.max(n-1,0);r<=Math.min(n+1,f-1);r++)for(let n=Math.max(t-1,0);n<=Math.min(t+1,p-1);n++){let t=(e*f+r)*p+n;m[t]&&!b[t]&&(b[t]=1,x.push(t))}}let S=/* @__PURE__ */ new Map;_((e,i)=>{if(!b[e])return;let o=a[i],s=S.get(o);if(s===void 0){if((s=t.push(t[o])-1)>65535)throw Error(`More than 65535 different block states`);n.push({...r.block(t[o]),heaped:!0}),S.set(o,s)}a[i]=s})}(l,r,u,n),r.length>65536)throw Error(`More than 65535 different block states`);let d=new Uint32Array(r.length*4),f=[],p=[],m=/* @__PURE__ */ new Map,h=e=>{let t=m.get(e);if(t===void 0){t=255;let r=n.textures[e].data;for(let e=3;e<r.length;e+=4)t=Math.min(t,r[e]);m.set(e,t)}return t};u.forEach((e,t)=>{let n=f.length/32,r=[],i=e?.quads??[],a=0;i.forEach((e,t)=>{let[n,i,,a]=e.p,o=us(a,n),s=us(i,n),c=ls(s,o),l=Math.hypot(...c);l<1e-8||Math.abs(lv(o,o)*lv(s,s)-lv(o,s)**2)<1e-12||r.push({p:[...n],n:c.map(e=>e/l),ea:o,eb:s,tex:e.tex,at:t})});let o=function(e){let t=e.map(()=>!0);if(e.length>64)return t;let n=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],r=e.map(e=>[e.p,n(e.p,e.eb),n(n(e.p,e.ea),e.eb),n(e.p,e.ea)]),i=e=>Math.round(e*1e5),a=e=>[...e].sort((e,t)=>i(e[2])-i(t[2])||i(e[1])-i(t[1])||i(e[0])-i(t[0]));return e.forEach((i,o)=>{let s=0;for(let n=0;n<o;n++){let c=e[n],l=lv(c.n,i.n);if(!t[n]||Math.abs(Math.abs(l)-1)>1e-6||Math.abs(lv(us(i.p,c.p),c.n))>1e-6)continue;let u=r[n],d=r[o];if(![0,1,2].some(e=>{let t=u.map(t=>t[e]),n=d.map(t=>t[e]);return Math.min(...t)>=Math.max(...n)+1e-6||Math.min(...n)>=Math.max(...t)+1e-6})){if(l<0&&c.tex===i.tex){let e=a(u),n=a(d);if(e.every((e,t)=>e.every((e,r)=>Math.abs(e-n[t][r])<1e-5))){t[o]=!1;break}}s++}}if(s){let e=i.n.map(e=>e*.0015*s);r[o]=r[o].map(t=>n(t,e)),i.p=n(i.p,e)}}),t}(r),s=!!e&&iv(e.name),[c,l]=(e=>cv.find(([t])=>t.test(e))?.[1]??[.8,0])(e?.name??``);r.forEach((t,n)=>{let r=i[t.at],{ea:u,eb:d,n:p}=t,m=lv(u,u),g=lv(u,d),_=lv(d,d),v=m*_-g*g,[y,b,,x]=r.uv,S=r.mat===is.water?4:r.mat===is.glass?3:h(r.tex)>249.9?0:s?2:1;if(S===0&&r.cull>=0&&Math.abs(m-1)<1e-6&&Math.abs(_-1)<1e-6&&(a|=1<<r.cull),!o[n])return;let C=S===4?t.p.map((e,t)=>e-p[t]*.002):t.p;f.push(...C,...p,...u.map((e,t)=>(_*e-g*d[t])/v),...d.map((e,t)=>(m*e-g*u[t])/v),...y,x[0]-y[0],x[1]-y[1],b[0]-y[0],b[1]-y[1],...r.tint.map(sv),r.emit,r.tex,r.cull,S,r.group,+r.bright,+s,c,l,+!!e?.heaped,0)}),d.set([n,f.length/32-n,e?.group??0,+!!e?.water|a<<1],t*4),p.push(a===63)});let g=l.size.map(e=>Math.ceil(e/8)),_=new Uint32Array(g[0]*g[1]*g[2]),v=u.map(e=>!!e&&e.emit>0),y=[],{w:b,h:x,l:S,data:C}=l;for(let e=0,t=0;e<b;e++)for(let n=0;n<x;n++)for(let r=0;r<S;r++,t++){let i=C[t];i&&(_[((e>>3)*g[1]+(n>>3))*g[2]+(r>>3)]=1,v[i]&&(e>0&&n>0&&r>0&&e<b-1&&n<x-1&&r<S-1&&p[C[t-1]]&&p[C[t+1]]&&p[C[t-S]]&&p[C[t+S]]&&p[C[t-x*S]]&&p[C[t+x*S]]||y.push(e,n,r,i)))}let w=y.length/4,T=new Float32Array(Math.max(w,1)*8),E=/* @__PURE__ */ new Map;for(let e=0;e<w;e++){let t=y[e*4+3],n=u[t],r=E.get(t);if(!r){let e=n.quads.flatMap(e=>e.p),i=n.emit*([`lava`,`magma_block`,`amethyst_cluster`].includes(n.name)?.25:1)*(n.name.endsWith(`candle`)?.25:1);r={at:[0,1,2].map(t=>e.length?Math.min(Math.max((Math.min(...e.map(e=>e[t]))+Math.max(...e.map(e=>e[t])))/2,.05),.95):.5),colour:n.color.map(e=>e*i)},E.set(t,r)}for(let t=0;t<3;t++)T[e*8+t]=y[e*4+t]+r.at[t],T[e*8+4+t]=r.colour[t]}let D=l.size.map(e=>Math.floor(e/12)+1),O=D[0]*D[1]*D[2],k=new Uint32Array(O+1),A=e=>{for(let t=0;t<w;t++){let[n,r,i]=[0,1,2].map(e=>[Math.max(Math.floor((T[t*8+e]-16)/12),0),Math.min(Math.floor((T[t*8+e]+16)/12),D[e]-1)]);for(let a=n[0];a<=n[1];a++)for(let n=r[0];n<=r[1];n++)for(let r=i[0];r<=i[1];r++)e((a*D[1]+n)*D[2]+r,t)}};A(e=>{k[e+1]++});for(let e=0;e<O;e++)k[e+1]+=k[e];let j=new Uint32Array(O+1+k[O]+1),M=k.slice();j.set(k),A((e,t)=>{j[O+1+M[e]++]=t});let ee=Float32Array.from({length:256},(e,t)=>sv(t)),N=n.res*n.res*4,P=new Float32Array(n.textures.length*N);return n.textures.forEach((e,t)=>{for(let n=0;n<N;n++)P[t*N+n]=(n&3)==3?e.data[n]/255:ee[e.data[n]]}),{grid:l,pal:d,quads:f.length?new Float32Array(f):/* @__PURE__ */ new Float32Array(32),tex:P,texRes:n.res,bricks:_,brickSize:g,lights:T,lightCount:w,lightCells:D,lightIndex:j,lightStarts:O+1,floor:c,build:[i,a,o]}}(ov(n,r,e),r,i);return this.scenes.clear(),this.scenes.set(e,a),i.missing.size&&this.log(`Warning: no model/texture for (shown magenta): ${[...i.missing].sort().slice(0,20).join(`, `)}`),a}async renderer(e=`high-performance`){return this.gpu&&this.gpu.card!==e&&(this.gpu.close(),this.gpu=null),this.gpu?.alive||(this.gpu=await ch.open(e=>this.log(e),e),this.log(`Rendering on GPU: ${this.gpu.name}`)),this.gpu}async options(e){let t=e.background_mode===`preset`?ry(e).backdrop??`studio_dark`:e.background_mode;if(t===`image`){if(!e.background_image)throw Error(`Background is set to your own picture, but no picture is chosen`);t=await c(e.background_image).then(op).catch(()=>{throw Error(`Can't open your background picture. Choose it again or pick another background`)})}else t===`studio_color`?t=e.background_color:t in um||(t=`studio_dark`);let{preset:n,yaw:r,pitch:i,fov:a,zoom:o,dof:s,fog:l,exposure:u,bloom:d,grain:f,sun_angle:p,sun_height:m,pan_x:h,pan_y:g,roll:_}=e;return{preset:n,yaw:r,pitch:i,fov:a,zoom:o,dof:s,fog:l,exposure:u,bloom:d,grain:f,sun_angle:p,sun_height:m,pan_x:h,pan_y:g,roll:_,backdrop:t,place:{x:e.background_x,y:e.background_y,size:e.background_size},lit:e.background_light,look:e.look[e.preset]??{},floor:e.floor??ry(e).floor??!1?Math.min(Math.max(e.floor_shine,0),1):null,air:ay(e)}}ticker=e=>(t,n)=>this.progress(.92*t/n,t>=n?`${e}: denoising and grading...`:`${e}: sample ${t}/${n}`);async render(e){let{settings:t,preview:n}=e;await this.load(e.schematic,e.assets);let r=await this.options(t),i=await this.renderer(e.card),a=this.sink(t),o=this.scene(a),[s,l]=n?[n[0],Math.max(Math.round(n[0]/iy(t)),1)]:function(e){if(e.width&&e.height)return[e.width,e.height];if(e.height)return[Math.max(Math.round(e.height*iy(e)),1),e.height];let t=e.width||Y.quality[e.quality][0];return[t,Math.round(t/iy(e))]}(t),d=n?n[1]:t.samples||Y.quality[t.quality][1],f={...r,width:s,height:l,samples:d,draft:!!n},p=!n&&(t.cutout??ry(t).cutout??!1),m=n?`Preview`:`Render`;this.progress(0,`${m}: starting...`);let h=await ey(i,o,{...f,tick:this.ticker(m)},p),g=[e.out];await u(e.out,await ly(h.image));let _=null;(e.mask||e.brand&&np(ep(e.brand)))&&(_=((e,t,n)=>new y(t,n,Uint8Array.from(e,e=>Math.min(Math.max(e,0),1)*255+.5)))(h.mask??(await ey(i,o,{...f,samples:Math.min(d,12),backdrop:null,floor:null,air:null},!0)).mask,s,l),e.mask&&await u(e.mask,await(e=>ly(new b(e.w,e.h).fill(0,0,0).paint([255,255,255],e)))(_)));let v=t=>e.out.replace(/\.[^.]+$/,`${t}.png`);p&&(await u(v(`_nobg`),await ly(h.cutout)),g.push(v(`_nobg`)));let x=null;if(e.brand&&!n)try{let t=await sm(h.image,e.brand,e.name??``,_,{open:c,source:await cy(e.assets)});await u(v(`_branded`),await ly(t)),g.push(v(`_branded`))}catch(e){x=e instanceof Error?e.message:String(e),this.log(`Branding skipped (the plain render was saved): ${x}`)}return{files:g,sink:a,brand_error:x,mask:e.mask??null}}async angles(e){let t=e.settings;await this.load(e.schematic,e.assets);let n=await this.options(t),r=await this.renderer(e.card),i=this.sink(t),a=this.scene(i),o=Math.round(480/iy(t)),s=iy(t)>=1?2:4,c=8/s,l=new OffscreenCanvas(480*s,o*c),d=l.getContext(`2d`);d.font=`12px sans-serif`,d.fillStyle=`#fff`;for(let e=0;e<8;e++){let t=e*45+10,i=e%s*480,c=Math.floor(e/s)*o;this.progress(e/8,`Angle ${e+1} of 8...`);let{image:l}=await ey(r,a,{...n,air:null,width:480,height:o,samples:8,yaw:t,draft:!0});d.putImageData(new ImageData(l.data,480,o),i,c),d.fillText(`yaw ${t}`,i+10,c+18)}return await u(e.out,await l.convertToBlob()),{files:[e.out],sink:i,columns:s,rows:c}}};const $=Y.colours,e2=new Set($.skip),t2=new Set($.skipTokens),n2=Object.fromEntries($.translucent),r2=Object.fromEntries($.dyes),i2={grass:[145,189,89],foliage:[119,171,47],water:[63,118,228]},a2=(e,t)=>e.map((e,n)=>(n&3)==3?e:e*t[n&3]/255);var o2=class{source;known=/* @__PURE__ */ new Map;constructor(e){this.source=e}get(e){let t=this.known.get(e);if(t===void 0){t=null;let n=this.source.read(`assets/minecraft/textures/block/${e}.png`);if(n){let e=ea(n);e.h>e.w&&e.h%e.w===0&&(e=e.crop([0,0,e.w,e.w])),(e.w!==16||e.h!==16)&&(e=e.w>16?e.resize(16,16,`box`):e.nearest(16,16)),t=Float32Array.from(e.data,(e,t)=>(t&3)==3?e/255:e)}this.known.set(e,t)}return t}pick(...e){return e.find(e=>this.get(e))}};function s2(e){let t=e.endsWith(`_door`)?[`${e}_bottom`,e]:[e];e.endsWith(`_wood`)&&t.push(e.slice(0,-5)+`_log`),e.endsWith(`_hyphae`)&&t.push(e.slice(0,-7)+`_stem`);let n=$.suffixes.find(t=>e.endsWith(`_${t}`));if(n){let r=e.slice(0,-n.length-1);t.push(...n===`carpet`?[`${r}_wool`,`${r}_block`,r]:n===`bed`?[`${r}_wool`]:[r,`${r}s`,`${r}_planks`,`${r}_block`,`${r}_bricks`,r.replaceAll(`_brick`,`_bricks`)])}return e.endsWith(`_door`)&&t.push(e.slice(0,-5)+`_planks`),t.map(e=>$.alias[e]??e)}function c2(e,t,n){let r=t.replaceAll(`waxed_`,``),i=e.get(`oak_planks`),a=e.get(`dirt`);if(r===`grass_block`&&e.get(`grass_block_top`)){let t=a2(e.get(`grass_block_top`),i2.grass),n=e.get(`grass_block_side_overlay`),r=(e.get(`grass_block_side`)??t).slice();if(n){let e=a2(n,i2.grass);for(let t=0;t<1024;t++)if((t&3)!=3){let n=e[t|3];r[t]=r[t]*(1-n)+e[t]*n}}return[t,r,a??r]}if(r===`farmland`&&e.get(`farmland`)&&a)return[n.moisture===`7`&&e.get(`farmland_moist`)||e.get(`farmland`),a,a];if((r===`crafting_table`||r===`bookshelf`)&&i){let t=e.pick(`${r}_side`,r);if(t)return[i,e.get(t),i]}if((r===`carved_pumpkin`||r===`jack_o_lantern`)&&e.get(`pumpkin_top`)){let t=e.pick(r,`pumpkin_side`);if(t)return[e.get(`pumpkin_top`),e.get(t),e.get(`pumpkin_top`)]}for(let t of s2(r)){let n=e.pick(`${t}_top`,`${t}_end`,t),r=e.pick(`${t}_side`,t,`${t}_front`),i=n??r,o=r??n;if(i&&o)return[i,o,e.pick(`${t}_bottom`)??($.dirtyBottom.some(e=>i.endsWith(e))&&a?`dirt`:i)].map(t=>{let n=t.replace(/_leaves$/,``),r=e.get(t),i=$.leafTints[n];return t===`water_still`?a2(r,i2.water):n===t?r:i?a2(r,i):$.tintedLeaves.includes(n)?a2(r,i2.foliage):r})}return null}const l2=(e,t,n,r)=>{let i=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(r,0x9e3779b1))>>>0;return i^=i>>>15,i=Math.imul(i,0x85ebca77)>>>0,((i^=i>>>13)&65535)/65535},u2=[38,66,112];function d2(e,t=u2,n){let r=e&&new o2(e);return(e,i)=>{let a=i.map(e=>e?la(e):[al,{}]),o=a.map(([e])=>function(e){let t=(e,t=e)=>({kind:1,alpha:1,side:e,top:t}),n=(e,t)=>({kind:2,alpha:n2[e],side:t,top:t});if(e===`water`)return n(`water`,[63,118,228]);if(e2.has(e)||!e.endsWith(`_block`)&&e.split(`_`).some(e=>t2.has(e)))return{kind:0,alpha:0,side:[0,0,0],top:[0,0,0]};for(let[n,[r,i,a]]of $.woods)if(e.includes(n))return e.includes(`leaves`)?t(a):/log|wood|stem|hyphae/.test(e)&&!e.includes(`stripped`)?t(r,i):t(i);let r=$.dyes.find(([t])=>e.includes(t))?.[0];if(r&&$.dyed.some(t=>e.includes(t))){let i=r2[r];return e.includes(`glass`)?n(`glass`,i):t(e.includes(`terracotta`)?i.map(e=>Math.trunc(e*.72+30)):i)}if(e.includes(`terracotta`))return t([152,94,67]);if(e.endsWith(`glass`)||e.includes(`glass_pane`))return n(`glass`,[200,225,235]);if(e.includes(`leaves`))return t([60,120,40]);for(let[t,n,r]of $.materials)if(e.includes(t)){let e=$.translucent.find(([e])=>t.includes(e));return{kind:e?2:1,alpha:e?e[1]:1,side:n,top:r??n}}let i=ui(new TextEncoder().encode(e));return t([90+i%120,90+(i>>>8)%120,90+(i>>>16)%120])}(e));Math.max(...e.size)>640&&(e=dl(e,Math.ceil(Math.max(...e.size)/640),a.map(([e])=>!uc.has(e))));let s=r&&a.map(([e,t],i)=>{let a=o[i];if(!a.kind)return null;let s=c2(r,e,t);if(!s){n?.add(e);let t=e=>Float32Array.from({length:1024},(t,n)=>(n&3)==3?1:e[n&3]);s=[t(a.top),t(a.side),t(a.side)]}return a.kind===1?s.map(e4):s});return ta(function(e,t,n,r,i){let a=new b(96,96),o=i??[0,0,0],s=i?255:0,c=ts(e,e=>t[e].kind>0);if(!c)return a.fill(...o,s);let l=e.crop(...c),u=l.size,d=u.map(e=>e/2),f=Math.PI/4,p=Math.PI/6,m=[-Math.cos(p)*Math.cos(f),-Math.sin(p),-Math.cos(p)*Math.sin(f)],h=og(ls(m,[0,1,0])),g=og(ls(h,m)),_=1/0,v=-1/0,y=1/0,S=-1/0;for(let e=0;e<l.w;e++)for(let n=0;n<l.l;n++){let r=0,i=l.h-1;for(;r<l.h&&!t[l.data[l.index(e,r,n)]].kind;)r++;if(r!==l.h){for(;!t[l.data[l.index(e,i,n)]].kind;)i--;for(let t of[r,i]){let r=[e+.5-d[0],t+.5-d[1],n+.5-d[2]],i=ig(r,h),a=ig(r,g);_=Math.min(_,i),v=Math.max(v,i),y=Math.min(y,a),S=Math.max(S,a)}}}let C=e=>Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2]),w=.25*(C(h)+C(g))+.35,T=Math.max(v-_+2*w,S-y+2*w)*1.04,E=(_+v)/2,D=(y+S)/2,O=Math.hypot(...u)+2,k=[.86,1.08,.7],A=/* @__PURE__ */ new Float32Array(36864),j=(e,t)=>{let n=((e+.5)/384-.5)*T+E,r=-((t+.5)/384-.5)*T+D,i=[0,1,2].map(e=>d[e]+n*h[e]+r*g[e]-m[e]*O),a=-1/0,o=1/0,s=0;for(let e=0;e<3;e++){let t=(u[e]-i[e])/m[e],n=-i[e]/m[e];t>a&&(a=t,s=e),o=Math.min(o,n)}return o>a?{o:i,t:a,axis:s}:null},M=1/0;for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=j(t,e);n&&(M=Math.min(M,n.t))}for(let e=0;e<384;e++)for(let i=0;i<384;i++){let a=j(i,e),c=[0,0,0],d=1;if(a){let{o:e}=a,i=e.map((e,t)=>x(Math.floor(e+m[t]*(a.t+1e-6)),0,u[t]-1)),o=i.map((t,n)=>(t-e[n])/m[n]),{t:s,axis:f}=a;for(;d>=.04&&i.every(e=>e>=0);){let a=l.data[l.index(...i)],u=t[a];if(u.kind){let t=e.map((e,t)=>e+m[t]*s-i[t]),o=t[(f+1)%3],l=t[(f+2)%3],p=Math.min(o,1-o)<.045||Math.min(l,1-l)<.045,h=n?.[a],g=f===1?u.top:u.side,_=0,v=u.alpha,y=k[f]*(p?h?.92:.8:1)*(1-.07*x((s-M)/(2*O),0,1)),b=l2(i[0],i[1],i[2],f+7);if(h){let e=f===0?1-t[2]:t[0],n=f===1?t[2]:1-t[1];g=h[f===1?0:1],_=(x(Math.trunc(n*16),0,15)*16+x(Math.trunc(e*16),0,15))*4,r[a]&&(v=g[_+3]),y*=.97+.06*b}else y*=(.93+.1*b)*(.97+.06*l2(i[0],i[1]+1e3*f,i[2],Math.floor(o*4)*4+Math.floor(l*4)));for(let e=0;e<3;e++)c[e]+=d*v*g[_+e]*y;d*=1-v}f=o[0]<=o[1]&&o[0]<=o[2]?0:o[1]<=o[2]?1:2,s=o[f],o[f]-=1/m[f],i[f]--}}let f=((95-Math.floor(e/4))*96+96-1-Math.floor(i/4))*4;for(let e=0;e<3;e++)A[f+e]+=c[e]+d*o[e];A[f+3]+=255-d*(255-s)}for(let e=0;e<A.length;e++)a.data[e]=Math.trunc(x(A[e]/16,0,255));return a}(e,o,s,a.map(([e])=>e.includes(`glass`)),t))}}function e4(e){let t=[0,0,0],n=e.slice(),r=0;for(let n=0;n<1024;n+=4)if(e[n+3]>=.5){r++;for(let r=0;r<3;r++)t[r]+=e[n+r]}for(let i=0;i<1024;i+=4){if(e[i+3]<.5)for(let e=0;e<3;e++)n[i+e]=r?t[e]/r*.55:[30,40,30][e];n[i+3]=1}return n}let t4=()=>void 0,n4=!1;const r4=new dy(e=>t4(`log`,e),(e,t)=>t4(`progress`,[e,t]));let i4=null;async function a4(e){return i4?.path!==e&&(i4=null,i4=new ol(e,await l(e))),i4}const o4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),s4={render:e=>r4.render(e),angles:e=>r4.angles(e),async brand(e){let t=await op(await c(e.image)),n=Math.max(t.w,t.h);e.most&&n>e.most&&(t=t.resize(t.w*e.most/n,t.h*e.most/n));let r=await sm(t,e.brand,e.name,await uy(e.mask),{open:c,source:await cy(e.assets)});return await u(e.out,await ly(r,/\.jpe?g$/i.test(e.out)?`image/jpeg`:`image/png`)),e.out},async brandCheck({brand:e,name:t}){return await((e,t,n)=>sm(new b(640,360).fill(0,0,0),e,t,new y(640,360),n))(e,t,{open:c,source:null}),!0},async tiles({jar:e}){let t=await cy([e]),n={};if(!t)return n;let r=e=>{let n=ea(t.read(`assets/minecraft/textures/block/${e}.png`));return n.crop([0,0,n.w,n.w])},i=e=>{for(let t=0;t<e.data.length;t+=4)e.data[t]*=145/255,e.data[t+1]*=189/255,e.data[t+2]*=89/255;return e};for(let[e,t]of Object.entries(Y.tiles))try{let a=e===`grass-top`?i(r(t)):e===`grass-side`?r(t).over(i(r(`grass_block_side_overlay`))):r(t),o=new Uint8Array(await(await ly(a)).arrayBuffer());n[e]=`data:image/png;base64,${btoa(String.fromCharCode(...o))}`}catch{}return n},async checkJar({jar:e}){return new lc(await sy([e])),!0},async swapOpen({path:e}){let t=(await a4(e)).info();if(!t.states.some((e,n)=>e&&t.counts[n]&&!uc.has(la(e)[0])))throw Error(`This schematic contains only air`);return t},async swapSurface({path:e,solid:t,opaque:n,shown:r,groups:i}){let a=await a4(e);return{...a.visible(t,i),...a.surface(n,r)}},async swapTextures({names:e,assets:t}){let n=await cy(t);return n?function(e,t){let n=new o2(t),r={},i=/* @__PURE__ */ new Map;for(let t of e){let e=c2(n,t,{});if(!e)continue;let a=[e[0],e[1]];if(t.endsWith(`lantern`)&&t!==`sea_lantern`&&t!==`jack_o_lantern`){let t=e[1],n=/* @__PURE__ */ new Float32Array(1024),r=/* @__PURE__ */ new Float32Array(1024),i=(e,n,r)=>{e.set(t.subarray(r*64,r*64+24),n*64+20)};for(let e=0;e<6;e++)i(n,5+e,9+e);for(let e=0;e<7;e++)i(r,9+e,2+e);i(r,8,2),a=[n,r]}r[t]=a.map(e=>{let n=String.fromCharCode(...($.grassy.includes(t)?a2(e,i2.grass):e).map((e,t)=>x(Math.round((t&3)==3?e*255:e),0,255))),r=i.get(n);return r===void 0&&(r=i.size,i.set(n,r)),r})}return{faces:r,tiles:ll(Uint8Array.from([...i.keys()].join(``),e=>e.charCodeAt(0)))}}(e,n):{faces:{},tiles:``}},async swapSave({path:e,out:t,changes:n,version:r,format:i,assets:a}){let o=await a4(e),s=i===`schematic`?`schem`:i;if(s!==`schem`&&s!==`bp`&&s!==o.kind)throw Error(`BUP can't turn this file into a .${s}`);let c=s===`bp`?d2(await cy(a)):void 0;return await u(t,s===`bp`&&o.kind!==`bp`?ru(o,{changes:n,draw:c,version:r})[0]:o.save(n,r,s,c)),t},async convert(e){n4=!1,i4=null;let t={done:0,failed:0,skipped:0,stopped:!1},n=/* @__PURE__ */ new Set,r=e.textures&&e.assets.some(Boolean),a=e.format===`bp`&&e.picture&&r?await sy(e.assets).catch(()=>{throw Error(`Can't read the block textures. Choose your Minecraft .jar again in Settings, or turn off Block textures`)}):null;for(let[o,c]of e.files.entries()){if(n4){t.stopped=!0;break}let f=`${e.outdir}/${c.folder?`${c.folder}/`:``}${i(c.path).replace(/\.[^.]*$/,``)}`,p=`${f}.${e.format}`,m;for(let t=2;n.has(p.toLowerCase());t++)p=`${f}_${t}.${e.format}`;if(n.add(p.toLowerCase()),s(p)&&!e.replace&&await d(p))m={path:c.path,out:p,state:`skipped`};else try{let t=/* @__PURE__ */ new Set,n=new ol(c.path,await l(c.path)),i=e.background===`transparent`?null:e.background?o4(e.background):u2,[o,s]=e.format===`schem`?iu(n):ru(n,{author:e.author,anchor:e.anchor,draw:e.picture?d2(a,i,t):void 0});await u(p,o),m={path:c.path,out:p,state:`done`,...s,untextured:r&&e.picture?[...t].sort():[]}}catch(e){m={path:c.path,out:p,state:`failed`,error:uo(e)?`Not enough memory for this build`:e instanceof Error?e.message:String(e)}}t[m.state]++,t4(`tool`,{item:m,count:o+1,total:e.files.length})}return t}},c4=e=>self.postMessage(e);let l4=Promise.resolve();self.onmessage=({data:e})=>{if(e.cmd===`stop`){n4=!0;return}let{id:t,cmd:n,args:r}=e;l4=l4.then(async()=>{t4=(e,n)=>c4({id:t,kind:e,data:n});try{c4({id:t,kind:`done`,data:await s4[n](r)})}catch(e){let n=uo(e);n&&(r4.forget(),i4=null),e instanceof TypeError&&console.error(e),c4({id:t,kind:`error`,data:n?`Ran out of memory. Close other tabs or use a smaller build`:e instanceof Error?e.message:String(e),trace:e instanceof Error?e.stack??String(e):String(e)})}})};