document.getElementById('go').addEventListener('click',function(){
var g=function(i){return document.getElementById(i).value};
var m='Hi Sani Travel, I’m '+(g('n')||'(name)')+'. I’d like a quote for '+g('d')+' on '+(g('t')||'(date)')+' for '+g('p')+' traveller(s).';
window.open('https://wa.me/60000000000?text='+encodeURIComponent(m),'_blank');
});
(function(){
var O='Kuala Lumpur';
var C={'Kuala Lumpur':[101.69,3.14],'Paris':[2.35,48.86],'Zurich':[8.54,47.38],'Interlaken':[7.86,46.69],'Rome':[12.5,41.9],'Florence':[11.26,43.77],'Venice':[12.33,45.44],'Barcelona':[2.17,41.39],'Madrid':[-3.7,40.42],'Istanbul':[28.98,41.01],'Cappadocia':[34.83,38.64],'London':[-0.13,51.51],'Edinburgh':[-3.19,55.95],'Tokyo':[139.69,35.68],'Kyoto':[135.77,35.01],'Osaka':[135.5,34.69],'Seoul':[126.98,37.57],'Jeju':[126.53,33.5],'Bangkok':[100.5,13.75],'Phuket':[98.39,7.88],'Bali':[115.19,-8.41],'Dubai':[55.27,25.2],'Abu Dhabi':[54.37,24.45],'Maldives':[73.51,4.18],'New York':[-74,40.71],'Washington DC':[-77.04,38.9],'Sydney':[151.21,-33.87],'Melbourne':[144.96,-37.81],'Makkah':[39.83,21.42],'Madinah':[39.61,24.47],'Penang':[100.33,5.41],'Langkawi':[99.8,6.35]};
var P=[
{n:'Tokyo & Kyoto Highlights',d:'7 days · flights + 6 nights hotel',p:'From RM 6,300',pl:['Tokyo','Kyoto','Osaka'],t:['Asia','East Asia','Japan'],f:1},
{n:'Paris & Swiss Alps',d:'9 days · flights + 8 nights hotel',p:'From RM 8,900',pl:['Paris','Zurich','Interlaken'],t:['Europe','France','Switzerland'],f:1},
{n:'Bali Retreat',d:'5 days · flights + 4 nights villa',p:'From RM 1,699',pl:['Bali'],t:['Asia','Southeast Asia','Indonesia'],f:1},
{n:'Dubai & Abu Dhabi',d:'5 days · flights + 4 nights hotel',p:'From RM 3,400',pl:['Dubai','Abu Dhabi'],t:['Middle East','Asia','UAE'],f:1},
{n:'Italy Classic',d:'8 days · flights + 7 nights hotel',p:'From RM 7,800',pl:['Rome','Florence','Venice'],t:['Europe','Italy']},
{n:'Barcelona & Madrid',d:'7 days · flights + 6 nights hotel',p:'From RM 6,900',pl:['Barcelona','Madrid'],t:['Europe','Spain']},
{n:'Istanbul & Cappadocia',d:'7 days · flights + 6 nights stay',p:'From RM 5,200',pl:['Istanbul','Cappadocia'],t:['Europe','Asia','Turkey']},
{n:'London & Edinburgh',d:'8 days · flights + 7 nights hotel',p:'From RM 8,200',pl:['London','Edinburgh'],t:['Europe','UK','United Kingdom']},
{n:'Seoul & Jeju',d:'6 days · flights + 5 nights hotel',p:'From RM 4,500',pl:['Seoul','Jeju'],t:['Asia','East Asia','South Korea']},
{n:'Bangkok & Phuket',d:'5 days · flights + 4 nights hotel',p:'From RM 1,899',pl:['Bangkok','Phuket'],t:['Asia','Southeast Asia','Thailand']},
{n:'Maldives Escape',d:'4 days · flights + 3 nights resort',p:'From RM 4,900',pl:['Maldives'],t:['Asia','Indian Ocean']},
{n:'New York & Washington DC',d:'8 days · flights + 7 nights hotel',p:'From RM 9,800',pl:['New York','Washington DC'],t:['North America','USA','United States']},
{n:'Sydney & Melbourne',d:'8 days · flights + 7 nights hotel',p:'From RM 7,400',pl:['Sydney','Melbourne'],t:['Oceania','Australia']},
{n:'Umrah Package',d:'10 days · flights + hotel near the Haram',p:'From RM 9,500',pl:['Makkah','Madinah'],t:['Middle East','Saudi Arabia']},
{n:'Penang Food Weekend',d:'3 days · coach + 2 nights hotel',p:'From RM 399',pl:['Penang'],t:['Malaysia','Asia','Southeast Asia']},
{n:'Langkawi Island Escape',d:'4 days · coach + ferry + stay',p:'From RM 899',pl:['Langkawi'],t:['Malaysia','Asia','Southeast Asia']}
];
var NS='http://www.w3.org/2000/svg';
function X(c){return [(c[0]+180)/360*1000,(72-c[1])/120*333]}
function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function ks(k){return k.pl.concat(k.t)}
function hit(k,v){return ks(k).some(function(x){return x.toLowerCase().indexOf(v)>-1})}
function card(k){var c=el('div','pkg');c.appendChild(el('h3',null,k.n));c.appendChild(el('small',null,k.d));c.appendChild(el('span',null,'Covers: '+k.pl.join(', ')));c.appendChild(el('b',null,k.p));return c}
var all=[];P.forEach(function(k){ks(k).forEach(function(x){if(all.indexOf(x)<0)all.push(x)})});
var ft=document.getElementById('feat');P.filter(function(k){return k.f}).forEach(function(k){ft.appendChild(card(k))});
var pos={};Object.keys(C).forEach(function(k){pos[k]=X(C[k])});
function arc(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],d=Math.sqrt(dx*dx+dy*dy);return 'M'+a[0].toFixed(1)+','+a[1].toFixed(1)+' Q'+((a[0]+b[0])/2).toFixed(1)+','+((a[1]+b[1])/2-Math.max(10,d*.28)).toFixed(1)+' '+b[0].toFixed(1)+','+b[1].toFixed(1)}
var arcsG=document.getElementById('arcs'),dotsG=document.getElementById('dots'),legs=[],dots={};
P.forEach(function(k,i){var prev=O;k.pl.forEach(function(x){var p=sv('path',{d:arc(pos[prev],pos[x]),'class':'arc'});arcsG.appendChild(p);legs.push([i,p]);prev=x})});
Object.keys(C).forEach(function(x){var g=sv('g',{'class':'dot',tabindex:'0','aria-label':x}),hc=sv('circle',{'class':'hit',cx:pos[x][0],cy:pos[x][1],r:11}),c=sv('circle',{cx:pos[x][0],cy:pos[x][1],r:3}),t=sv('text',{x:pos[x][0]+7,y:pos[x][1]-6});t.textContent=x;g.appendChild(hc);g.appendChild(c);g.appendChild(t);dotsG.appendChild(g);dots[x]={g:g,c:c,h:hc,t:t,on:x===O};
g.addEventListener('pointerenter',function(){showTip(x,c)});g.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hideTip()});g.addEventListener('focus',function(){showTip(x,c)});g.addEventListener('blur',hideTip)});
var TY={};
['London','New York','Washington DC','Sydney','Melbourne','Tokyo','Seoul','Bangkok','Dubai','Abu Dhabi','Madrid','Barcelona','Paris','Rome','Florence','Venice','Istanbul','Kuala Lumpur','Osaka','Zurich','Edinburgh','Penang'].forEach(function(x){TY[x]='city'});
['Bali','Phuket','Maldives','Langkawi','Jeju'].forEach(function(x){TY[x]='beach'});
['Makkah','Madinah','Cappadocia'].forEach(function(x){TY[x]='desert'});
TY['Interlaken']='mountain';TY['Kyoto']='temple';
var AC={city:['#8EC5F0','#FFE9B8'],beach:['#4FC3DA','#FFE9A8'],mountain:['#8DB6E8','#EEF5FF'],temple:['#F9B0A8','#FFE8CC'],desert:['#F3BE72','#FFEBBE']};
function art(t){var c=AC[t],b='';
if(t==='city')b='<circle cx="165" cy="30" r="14" fill="#FFF3C4"/><g fill="#23405F"><rect x="10" y="62" width="24" height="48"/><rect x="38" y="40" width="22" height="70"/><rect x="64" y="55" width="26" height="55"/><rect x="94" y="28" width="20" height="82"/><rect x="118" y="62" width="28" height="48"/><rect x="150" y="48" width="22" height="62"/><rect x="176" y="66" width="24" height="44"/></g>';
else if(t==='beach')b='<circle cx="150" cy="34" r="18" fill="#FFF3C4"/><rect y="74" width="210" height="36" fill="#1E7FA8"/><path d="M0 82 Q26 74 52 82 T104 82 T156 82 T210 82" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M62 110 Q68 84 58 56" stroke="#6B4A2B" stroke-width="4" fill="none"/><g fill="#2E8B57"><path d="M58 56 Q36 44 22 58 Q40 50 58 56Z"/><path d="M58 56 Q78 40 94 54 Q76 48 58 56Z"/><path d="M58 56 Q50 34 36 30 Q54 36 58 56Z"/></g>';
else if(t==='mountain')b='<circle cx="168" cy="26" r="12" fill="#FFF3C4"/><path d="M0 110 L50 46 L84 88 L124 30 L170 90 L190 70 L210 110Z" fill="#5E7FA8"/><path d="M124 30 L110 52 L124 46 L136 54Z" fill="#fff"/><path d="M50 46 L40 60 L50 56 L60 62Z" fill="#fff"/><rect y="98" width="210" height="12" fill="#3F7F57"/>';
else if(t==='temple')b='<circle cx="105" cy="34" r="22" fill="#FFF3C4"/><g fill="#D9232D"><rect x="66" y="42" width="78" height="8" rx="2"/><rect x="74" y="58" width="62" height="6"/><rect x="82" y="50" width="8" height="52"/><rect x="120" y="50" width="8" height="52"/></g><rect y="100" width="210" height="10" fill="#3A6B4A"/>';
else b='<circle cx="160" cy="34" r="16" fill="#FFF3C4"/><path d="M0 90 Q50 60 100 88 T210 80 L210 110 L0 110Z" fill="#D9964B"/><path d="M0 100 Q70 76 130 98 T210 94 L210 110 L0 110Z" fill="#C27B36"/>';
return '<svg viewBox="0 0 210 110" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><rect width="210" height="110" fill="url(#sg)"/>'+b+'</svg>'}
var tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
function hideTip(){tip.className=''}
function showTip(x,c){var pk=P.filter(function(k){return k.pl.indexOf(x)>-1})[0];
tip.innerHTML=art(TY[x]||'city')+'<div class="tb"><h4></h4><p></p></div>';
tip.querySelector('h4').textContent=x;tip.querySelector('p').textContent=pk?pk.n+' \u00b7 '+pk.p:'Our home base';
var r=c.getBoundingClientRect(),l=Math.max(8,Math.min(window.innerWidth-218,r.left+r.width/2-105)),t=r.top-tip.offsetHeight-12;if(t<8)t=r.bottom+12;
tip.style.left=l+'px';tip.style.top=t+'px';tip.className='show'}
document.addEventListener('pointerdown',function(e){if(!e.target.closest||!e.target.closest('.dot'))hideTip()});
var svgEl=document.getElementById('map'),vb=[0,0,1000,333],raf=0;
function layout(){var s=vb[2]/1000;svgEl.style.setProperty('--s',s);Object.keys(dots).forEach(function(x){var d=dots[x];d.c.setAttribute('r',(d.on?5:3)*s);d.h.setAttribute('r',11*s);d.t.setAttribute('x',pos[x][0]+7*s);d.t.setAttribute('y',pos[x][1]-6*s)})}
function zoomTo(t){hideTip();cancelAnimationFrame(raf);var f=vb.slice(),t0=null,rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function step(ts){if(t0===null)t0=ts;var k=rm?1:Math.min(1,(ts-t0)/800);var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;for(var i=0;i<4;i++)vb[i]=f[i]+(t[i]-f[i])*e;svgEl.setAttribute('viewBox',vb.join(' '));layout();if(k<1)raf=requestAnimationFrame(step)}
raf=requestAnimationFrame(step)}
function paint(m){var s={};s[O]=1;if(m)m.forEach(function(i){P[i].pl.forEach(function(x){s[x]=1})});
legs.forEach(function(l){l[1].setAttribute('class','arc'+(m&&m.indexOf(l[0])>-1?' on':''))});
Object.keys(dots).forEach(function(x){var on=!!s[x]&&(m||x===O);dots[x].on=on;dots[x].g.setAttribute('class','dot'+(on?' on':''))});
var t=[0,0,1000,333];
if(m&&m.length){var xs=[],ys=[];Object.keys(s).forEach(function(x){xs.push(pos[x][0]);ys.push(pos[x][1])});
var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs),y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
var w=Math.max((x1-x0)*1.45,150),hh=(y1-y0)*1.8+36;w=Math.min(1000,Math.max(w,hh*3.003));hh=w*.333;
var cx=(x0+x1)/2,cy=(y0+y1)/2-hh*.04;t=[Math.max(0,Math.min(1000-w,cx-w/2)),Math.max(0,Math.min(333-hh,cy-hh/2)),w,hh]}
zoomTo(t)}
var q=document.getElementById('q'),sug=document.getElementById('sug'),res=document.getElementById('res'),act=-1;
function render(){
var v=q.value.trim().toLowerCase();res.textContent='';sug.textContent='';act=-1;
if(!v){sug.hidden=true;q.setAttribute('aria-expanded','false');paint(null);return}
var s=all.filter(function(x){return x.toLowerCase().indexOf(v)===0}).concat(all.filter(function(x){return x.toLowerCase().indexOf(v)>0})).slice(0,6);
s.forEach(function(x){var li=el('li',null,x);li.setAttribute('role','option');var c=P.filter(function(k){return ks(k).indexOf(x)>-1}).length;li.appendChild(el('small',null,c+(c>1?' trips':' trip')));li.addEventListener('mousedown',function(e){e.preventDefault();pick(x)});sug.appendChild(li)});
sug.hidden=!s.length;q.setAttribute('aria-expanded',String(!sug.hidden));
var mi=[];P.forEach(function(k,i){if(hit(k,v))mi.push(i)});paint(mi);
if(mi.length){res.appendChild(el('p','cnt',mi.length+(mi.length>1?' trips match':' trip matches')+' \u201c'+q.value.trim()+'\u201d'));
var g=el('div','pkgs');mi.forEach(function(i){g.appendChild(card(P[i]))});res.appendChild(g)}
else{var b=el('div','miss');b.appendChild(el('p',null,'We don\u2019t have a set trip to \u201c'+q.value.trim()+'\u201d yet. Tell us what you have in mind and we\u2019ll try to arrange it.'));var a=el('a','btn','Ask for a custom trip');a.href='#enquire';b.appendChild(a);res.appendChild(b)}
}
function pick(x){q.value=x;render();sug.hidden=true;q.setAttribute('aria-expanded','false')}
q.addEventListener('input',render);
q.addEventListener('focus',function(){if(q.value)render()});
q.addEventListener('keydown',function(e){var li=sug.children;if(sug.hidden||!li.length)return;
if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;for(var i=0;i<li.length;i++)li[i].className=i===act?'on':''}
else if(e.key==='Enter'){e.preventDefault();pick(li[act<0?0:act].firstChild.textContent)}
else if(e.key==='Escape'){sug.hidden=true}});
q.addEventListener('blur',function(){sug.hidden=true});
paint(null);
})();
