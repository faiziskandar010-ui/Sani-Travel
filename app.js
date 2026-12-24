/* Sani Travel v2 - 3D globe. Config: set WA to the real WhatsApp number (digits only, with country code). */
var WA='60000000000';
(function(){
var O='Kuala Lumpur';
var C={'Kuala Lumpur':[101.69,3.14],'Paris':[2.35,48.86],'Zurich':[8.54,47.38],'Interlaken':[7.86,46.69],'Rome':[12.5,41.9],'Florence':[11.26,43.77],'Venice':[12.33,45.44],'Barcelona':[2.17,41.39],'Madrid':[-3.7,40.42],'Istanbul':[28.98,41.01],'Cappadocia':[34.83,38.64],'London':[-0.13,51.51],'Edinburgh':[-3.19,55.95],'Tokyo':[139.69,35.68],'Kyoto':[135.77,35.01],'Osaka':[135.5,34.69],'Seoul':[126.98,37.57],'Jeju':[126.53,33.5],'Bangkok':[100.5,13.75],'Phuket':[98.39,7.88],'Bali':[115.19,-8.41],'Dubai':[55.27,25.2],'Abu Dhabi':[54.37,24.45],'Maldives':[73.51,4.18],'New York':[-74,40.71],'Washington DC':[-77.04,38.9],'Sydney':[151.21,-33.87],'Melbourne':[144.96,-37.81],'Makkah':[39.83,21.42],'Madinah':[39.61,24.47],'Penang':[100.33,5.41],'Langkawi':[99.8,6.35],'Santorini':[25.43,36.39],'Mykonos':[25.33,37.45]};
var P=[
{n:'Tokyo & Kyoto Highlights',d:'7 days · flights + 6 nights hotel',p:'From RM 6,300',m:'Sorotan Tokyo & Kyoto',dm:'7 hari · penerbangan + hotel 6 malam',pl:['Tokyo','Kyoto','Osaka'],t:['Asia','East Asia','Japan'],f:1},
{n:'Paris & Swiss Alps',d:'9 days · flights + 8 nights hotel',p:'From RM 8,900',m:'Paris & Alps Switzerland',dm:'9 hari · penerbangan + hotel 8 malam',pl:['Paris','Zurich','Interlaken'],t:['Europe','France','Switzerland'],f:1},
{n:'Bali Retreat',d:'5 days · flights + 4 nights villa',p:'From RM 1,699',m:'Percutian Santai Bali',dm:'5 hari · penerbangan + vila 4 malam',pl:['Bali'],t:['Asia','Southeast Asia','Indonesia','Islands'],f:1},
{n:'Dubai & Abu Dhabi',d:'5 days · flights + 4 nights hotel',p:'From RM 3,400',m:'Dubai & Abu Dhabi',dm:'5 hari · penerbangan + hotel 4 malam',pl:['Dubai','Abu Dhabi'],t:['Middle East','Asia','UAE'],f:1},
{n:'Italy Classic',d:'8 days · flights + 7 nights hotel',p:'From RM 7,800',m:'Itali Klasik',dm:'8 hari · penerbangan + hotel 7 malam',pl:['Rome','Florence','Venice'],t:['Europe','Italy']},
{n:'Barcelona & Madrid',d:'7 days · flights + 6 nights hotel',p:'From RM 6,900',m:'Barcelona & Madrid',dm:'7 hari · penerbangan + hotel 6 malam',pl:['Barcelona','Madrid'],t:['Europe','Spain']},
{n:'Istanbul & Cappadocia',d:'7 days · flights + 6 nights stay',p:'From RM 5,200',m:'Istanbul & Cappadocia',dm:'7 hari · penerbangan + penginapan 6 malam',pl:['Istanbul','Cappadocia'],t:['Europe','Asia','Turkey']},
{n:'London & Edinburgh',d:'8 days · flights + 7 nights hotel',p:'From RM 8,200',m:'London & Edinburgh',dm:'8 hari · penerbangan + hotel 7 malam',pl:['London','Edinburgh'],t:['Europe','UK','United Kingdom']},
{n:'Seoul & Jeju',d:'6 days · flights + 5 nights hotel',p:'From RM 4,500',m:'Seoul & Jeju',dm:'6 hari · penerbangan + hotel 5 malam',pl:['Seoul','Jeju'],t:['Asia','East Asia','South Korea','Islands']},
{n:'Bangkok & Phuket',d:'5 days · flights + 4 nights hotel',p:'From RM 1,899',m:'Bangkok & Phuket',dm:'5 hari · penerbangan + hotel 4 malam',pl:['Bangkok','Phuket'],t:['Asia','Southeast Asia','Thailand','Islands']},
{n:'Maldives Escape',d:'4 days · flights + 3 nights resort',p:'From RM 4,900',m:'Percutian Maldives',dm:'4 hari · penerbangan + resort 3 malam',pl:['Maldives'],t:['Asia','Indian Ocean','Islands']},
{n:'New York & Washington DC',d:'8 days · flights + 7 nights hotel',p:'From RM 9,800',m:'New York & Washington DC',dm:'8 hari · penerbangan + hotel 7 malam',pl:['New York','Washington DC'],t:['North America','USA','United States']},
{n:'Sydney & Melbourne',d:'8 days · flights + 7 nights hotel',p:'From RM 7,400',m:'Sydney & Melbourne',dm:'8 hari · penerbangan + hotel 7 malam',pl:['Sydney','Melbourne'],t:['Oceania','Australia']},
{n:'Umrah Package',d:'10 days · flights + hotel near the Haram',p:'From RM 9,500',m:'Pakej Umrah',dm:'10 hari · penerbangan + hotel berhampiran Masjidil Haram',pl:['Makkah','Madinah'],t:['Middle East','Saudi Arabia','Pilgrimage','Umrah'],fz:1,fe:'Standard Umrah package: pilgrimage to Makkah and Madinah. Itinerary and dates to be confirmed by Sani Travel.',fm:'Pakej Umrah standard: ziarah ke Makkah dan Madinah. Jadual dan tarikh akan disahkan oleh Sani Travel.'},
{n:'VIP Umrah Package',d:'Details to be confirmed',p:'Price on request',m:'Pakej Umrah VIP',dm:'Butiran akan disahkan',pl:['Makkah','Madinah'],t:['Middle East','Saudi Arabia','Pilgrimage','Umrah','VIP'],fz:1,fe:'A premium Umrah experience. Inclusions, hotel category and dates to be confirmed by Sani Travel.',fm:'Pengalaman Umrah premium. Kemudahan, kategori hotel dan tarikh akan disahkan oleh Sani Travel.'},
{n:'Hajj Package',d:'Dates and details to be confirmed',p:'Price on request',m:'Pakej Haji',dm:'Tarikh dan butiran akan disahkan',pl:['Makkah','Madinah'],t:['Middle East','Saudi Arabia','Pilgrimage','Hajj'],fz:1,fe:'Hajj pilgrimage packages. Availability, quota and requirements to be confirmed by Sani Travel.',fm:'Pakej ibadah haji. Kekosongan, kuota dan syarat akan disahkan oleh Sani Travel.'},
{n:'Penang Food Weekend',d:'3 days · coach + 2 nights hotel',p:'From RM 399',m:'Hujung Minggu Makanan Pulau Pinang',dm:'3 hari · bas + hotel 2 malam',pl:['Penang'],t:['Malaysia','Asia','Southeast Asia','Islands']},
{n:'Langkawi Island Escape',d:'4 days · coach + ferry + stay',p:'From RM 899',m:'Percutian Pulau Langkawi',dm:'4 hari · bas + feri + penginapan',pl:['Langkawi'],t:['Malaysia','Asia','Southeast Asia','Islands']},
{n:'Greek Islands',d:'7 days · flights + 6 nights stay',p:'From RM 7,200',m:'Pulau-pulau Greece',dm:'7 hari · penerbangan + penginapan 6 malam',pl:['Santorini','Mykonos'],t:['Europe','Greece','Islands']}
];

var lang='en',TR={'Islands':'Pulau','Europe':'Eropah','Middle East':'Timur Tengah','Southeast Asia':'Asia Tenggara','East Asia':'Asia Timur','North America':'Amerika Utara','Indian Ocean':'Lautan Hindi','France':'Perancis','Italy':'Itali','Spain':'Sepanyol','Turkey':'Turki','Japan':'Jepun','South Korea':'Korea Selatan','United States':'Amerika Syarikat','Saudi Arabia':'Arab Saudi','Greece':'Yunani','Penang':'Pulau Pinang','Hajj':'Haji','Pilgrimage':'Ziarah'};
function L(x){return lang==='ms'?(TR[x]||x):x}
function pn(k){return lang==='ms'?k.m:k.n}
function pd(k){return lang==='ms'?k.dm:k.d}
function pp(k){return lang==='ms'?(k.p==='Price on request'?'Harga atas permintaan':k.p.replace('From','Daripada')):k.p}
function ks(k){return k.pl.concat(k.t)}
function hit(k,v){return ks(k).some(function(x){return x.toLowerCase().indexOf(v)>-1||(TR[x]||'').toLowerCase().indexOf(v)>-1})}

var TY={};
['London','New York','Washington DC','Sydney','Melbourne','Tokyo','Seoul','Bangkok','Dubai','Abu Dhabi','Madrid','Barcelona','Paris','Rome','Florence','Venice','Istanbul','Kuala Lumpur','Osaka','Zurich','Edinburgh','Penang'].forEach(function(x){TY[x]='city'});
['Bali','Phuket','Maldives','Langkawi','Jeju','Santorini','Mykonos'].forEach(function(x){TY[x]='beach'});
['Makkah','Madinah','Cappadocia'].forEach(function(x){TY[x]='desert'});
TY['Interlaken']='mountain';TY['Kyoto']='temple';
var AC={city:['#8EC5F0','#FFE9B8'],beach:['#4FC3DA','#FFE9A8'],mountain:['#8DB6E8','#EEF5FF'],temple:['#F9B0A8','#FFE8CC'],desert:['#F3BE72','#FFEBBE']};
function art(t){var c=AC[t],b='';
if(t==='city')b='<circle cx="165" cy="30" r="14" fill="#FFF3C4"/><g fill="#23405F"><rect x="10" y="62" width="24" height="48"/><rect x="38" y="40" width="22" height="70"/><rect x="64" y="55" width="26" height="55"/><rect x="94" y="28" width="20" height="82"/><rect x="118" y="62" width="28" height="48"/><rect x="150" y="48" width="22" height="62"/><rect x="176" y="66" width="24" height="44"/></g>';
else if(t==='beach')b='<circle cx="150" cy="34" r="18" fill="#FFF3C4"/><rect y="74" width="210" height="36" fill="#1E7FA8"/><path d="M0 82 Q26 74 52 82 T104 82 T156 82 T210 82" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M62 110 Q68 84 58 56" stroke="#6B4A2B" stroke-width="4" fill="none"/><g fill="#2E8B57"><path d="M58 56 Q36 44 22 58 Q40 50 58 56Z"/><path d="M58 56 Q78 40 94 54 Q76 48 58 56Z"/><path d="M58 56 Q50 34 36 30 Q54 36 58 56Z"/></g>';
else if(t==='mountain')b='<circle cx="168" cy="26" r="12" fill="#FFF3C4"/><path d="M0 110 L50 46 L84 88 L124 30 L170 90 L190 70 L210 110Z" fill="#5E7FA8"/><path d="M124 30 L110 52 L124 46 L136 54Z" fill="#fff"/><path d="M50 46 L40 60 L50 56 L60 62Z" fill="#fff"/><rect y="98" width="210" height="12" fill="#3F7F57"/>';
else if(t==='temple')b='<circle cx="105" cy="34" r="22" fill="#FFF3C4"/><g fill="#D9232D"><rect x="66" y="42" width="78" height="8" rx="2"/><rect x="74" y="58" width="62" height="6"/><rect x="82" y="50" width="8" height="52"/><rect x="120" y="50" width="8" height="52"/></g><rect y="100" width="210" height="10" fill="#3A6B4A"/>';
else b='<circle cx="160" cy="34" r="16" fill="#FFF3C4"/><path d="M0 90 Q50 60 100 88 T210 80 L210 110 L0 110Z" fill="#D9964B"/><path d="M0 100 Q70 76 130 98 T210 94 L210 110 L0 110Z" fill="#C27B36"/>';
return '<svg viewBox="0 0 210 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><rect width="210" height="110" fill="url(#sg)"/>'+b+'</svg>'}
var tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);
var WT={'Kuala Lumpur':'Petronas Towers','Paris':'Eiffel Tower','Zurich':'Grossm\u00fcnster, Zurich','Interlaken':'Interlaken','Rome':'Colosseum','Florence':'Florence Cathedral','Venice':'Grand Canal (Venice)','Barcelona':'Sagrada Fam\u00edlia','Madrid':'Royal Palace of Madrid','Istanbul':'Hagia Sophia','Cappadocia':'Cappadocia','London':'Big Ben','Edinburgh':'Edinburgh Castle','Tokyo':'Tokyo Tower','Kyoto':'Fushimi Inari-taisha','Osaka':'Osaka Castle','Seoul':'Gyeongbokgung','Jeju':'Seongsan Ilchulbong','Bangkok':'Wat Arun','Phuket':'Phuket Province','Bali':'Tanah Lot','Dubai':'Burj Khalifa','Abu Dhabi':'Sheikh Zayed Grand Mosque','Maldives':'Maldives','New York':'Statue of Liberty','Washington DC':'Lincoln Memorial','Sydney':'Sydney Opera House','Melbourne':'Flinders Street railway station','Makkah':'Masjid al-Haram','Madinah':'Al-Masjid an-Nabawi','Penang':'Kek Lok Si','Langkawi':'Langkawi Sky Bridge'},PH={};
function photo(x){
function put(u){if(tip.dataset.x!==x)return;var ph=tip.querySelector('.ph');if(!ph)return;var im=new Image();im.alt=x;im.onload=function(){if(tip.dataset.x===x){ph.textContent='';ph.appendChild(im)}};im.src=u}
function wiki(i){var L=[WT[x]||x,x];if(i>=L.length){PH[x]='-';return}
fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(L[i].replace(/ /g,'_'))).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){if(j.thumbnail){PH[x]=j.thumbnail.source;put(PH[x])}else wiki(i+1)}).catch(function(){wiki(i+1)})}
if(PH[x]){if(PH[x]!=='-')put(PH[x]);return}
var local='assets/places/'+x.toLowerCase().replace(/ /g,'-')+'.jpg',t=new Image();
t.onload=function(){PH[x]=local;put(local)};t.onerror=function(){wiki(0)};t.src=local}
function hideTip(){tip.className=''}
function showTip(x,c){var pk=P.filter(function(k){return k.pl.indexOf(x)>-1})[0];
tip.innerHTML='<div class="ph">'+art(TY[x]||'city')+'</div><div class="tb"><h4></h4><p></p></div>';tip.dataset.x=x;photo(x);
tip.querySelector('h4').textContent=L(x);tip.querySelector('p').textContent=pk?pn(pk)+' \u00b7 '+pp(pk):(lang==='ms'?'Pangkalan kami':'Our home base');
var r=c.getBoundingClientRect(),l=Math.max(8,Math.min(window.innerWidth-248,r.left+r.width/2-120)),t=r.top-tip.offsetHeight-12;if(t<8)t=r.bottom+12;
tip.style.left=l+'px';tip.style.top=t+'px';tip.className='show'}
document.addEventListener('pointerdown',function(e){if(!e.target.closest||!e.target.closest('.dot'))hideTip()});

function $(s,r){return (r||document).querySelector(s)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
var why='';
var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches,mobile=window.matchMedia('(max-width:760px)').matches;
var all=[];P.forEach(function(k){ks(k).forEach(function(x){if(all.indexOf(x)<0)all.push(x)})});
var placeKeys=Object.keys(C),G={ready:false};
function card(k){var c=el('div','pkg'),ds=pd(k).split(' \u00b7 ');
if(ds.length>1)c.appendChild(el('span','dur',ds.shift()));
c.appendChild(el('h3',null,pn(k)));c.appendChild(el('small',null,ds.join(' \u00b7 ')));
c.appendChild(el('span','cov',(lang==='ms'?'Merangkumi: ':'Covers: ')+k.pl.map(L).join(', ')));
var f=el('div','pf');f.appendChild(el('b',null,pp(k)));var b=el('button','pe',lang==='ms'?'Tanya':'Enquire');b.type='button';b.addEventListener('click',function(){enquire(pn(k))});f.appendChild(b);c.appendChild(f);return c}
function enquire(name){$('#d').value=name;$('#enquire').scrollIntoView({behavior:rm?'auto':'smooth'});setTimeout(function(){($('#n').value?$('#cp'):$('#n')).focus({preventScroll:true})},600)}
var rails=[];
function curIdx(r){var k=r.children,b=k[0].offsetLeft,best=0,bd=1e9;for(var i=0;i<k.length;i++){var d=Math.abs(k[i].offsetLeft-b-r.scrollLeft);if(d<bd){bd=d;best=i}}return best}
function goTo(r,i){var k=r.children,x=k[i].offsetLeft-k[0].offsetLeft;if(r.scrollTo)r.scrollTo({left:x,behavior:rm?'auto':'smooth'});else r.scrollLeft=x}
function autoplay(w){var r=w.rail,n=r.children.length,stopped=rm,hov=false,vis=true,dots=el('div','fdots'),ds=[],st;
for(var i=0;i<n;i++)(function(i){var b=el('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.addEventListener('click',function(){goTo(r,i)});dots.appendChild(b);ds.push(b)})(i);
function mark(){var c=curIdx(r);ds.forEach(function(b,i){b.className=i===c?'on':''})}
r.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(mark,60)},{passive:true});mark();
function stop(){stopped=true}
['pointerdown','touchstart','keydown'].forEach(function(ev){w.addEventListener(ev,stop,{passive:true})});
w.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY))stop()},{passive:true});
w.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.rbtn'))stop()});dots.addEventListener('click',stop);
w.addEventListener('mouseenter',function(){hov=true});w.addEventListener('mouseleave',function(){hov=false});
if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(w);
var timer=setInterval(function(){if(!document.body.contains(w)){clearInterval(timer);return}if(stopped||hov||!vis||document.hidden||n<2)return;goTo(r,(curIdx(r)+1)%n)},4200);
return dots}
function chk(w){w.classList.toggle('noscroll',w.rail.scrollWidth<=w.rail.clientWidth+2)}
function rail(cls){var w=el('div','railwrap'),r=el('div',cls||'pkgs'),p=el('button','rbtn prev','\u2039'),n=el('button','rbtn next','\u203a');p.type=n.type='button';p.setAttribute('aria-label','Previous');n.setAttribute('aria-label','Next');
p.addEventListener('click',function(){r.scrollBy({left:-r.clientWidth*.8,behavior:'smooth'})});n.addEventListener('click',function(){r.scrollBy({left:r.clientWidth*.8,behavior:'smooth'})});
var dn=false,sx=0,sl=0,mvd=0;
r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0||(e.target.closest&&e.target.closest('button')))return;dn=true;sx=e.clientX;sl=r.scrollLeft;mvd=0;r.classList.add('dragging');try{r.setPointerCapture(e.pointerId)}catch(x){}});
r.addEventListener('pointermove',function(e){if(!dn)return;var dx=e.clientX-sx;mvd=Math.max(mvd,Math.abs(dx));r.scrollLeft=sl-dx});
function up(){if(!dn)return;dn=false;r.classList.remove('dragging');if(r.children.length)goTo(r,curIdx(r))}
r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);
r.addEventListener('click',function(e){if(mvd>5){e.stopPropagation();e.preventDefault();mvd=0}},true);
w.appendChild(r);w.appendChild(p);w.appendChild(n);w.rail=r;rails.push(w);setTimeout(function(){chk(w)},60);return w}
window.addEventListener('resize',function(){rails=rails.filter(function(w){return document.body.contains(w)});rails.forEach(chk)});
var feat=$('#feat'),fsl=$('#fslider');
function renderFeat(){feat.textContent='';var w=rail();P.filter(function(k){return !k.fz}).forEach(function(k){w.rail.appendChild(card(k))});feat.appendChild(w)}
var FART='<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="khatam" width="40" height="40" patternUnits="userSpaceOnUse"><rect x="9" y="9" width="22" height="22" fill="none" stroke="#E7C26A" stroke-opacity=".38"/><rect x="9" y="9" width="22" height="22" fill="none" stroke="#E7C26A" stroke-opacity=".38" transform="rotate(45 20 20)"/></pattern></defs><rect width="200" height="200" fill="url(#khatam)"/><circle cx="96" cy="100" r="44" fill="#E7C26A"/><circle cx="112" cy="92" r="38" fill="#5a0a10"/><polygon points="142,70 145,79 154,79 147,85 150,94 142,89 134,94 137,85 130,79 139,79" fill="#E7C26A"/></svg>';
function seeGlobe(key){window.scrollTo({top:0,behavior:rm?'auto':'smooth'});setTimeout(function(){pick(key)},rm?0:700)}
function slide(k){var ms=lang==='ms',vip=/VIP/.test(k.n),s=el('article','fcard'+(vip?' vip':'')),a=el('div','fart'),b=el('div','fbody');a.innerHTML=FART;s.appendChild(a);
b.appendChild(el('span','fbadge',vip?'VIP':(/Hajj/.test(k.n)?(ms?'Haji':'Hajj'):'Standard')));b.appendChild(el('h3',null,pn(k)));b.appendChild(el('p','fdesc',ms?k.fm:k.fe));
b.appendChild(el('p','fcov',(ms?'Merangkumi: ':'Covers: ')+k.pl.map(L).join(', ')));
var f=el('div','ff');f.appendChild(el('b',null,pp(k)));var e=el('button','fbtn',ms?'Tanya':'Enquire');e.type='button';e.addEventListener('click',function(){enquire(pn(k))});
var g=el('button','fbtn ghost',ms?'Lihat di glob':'See on globe');g.type='button';g.addEventListener('click',function(){seeGlobe(k.pl[0])});f.appendChild(e);f.appendChild(g);b.appendChild(f);s.appendChild(b);return s}
function renderFeatured(){fsl.textContent='';var w=rail('fs');P.filter(function(k){return k.fz}).forEach(function(k){w.rail.appendChild(slide(k))});fsl.appendChild(w);fsl.appendChild(autoplay(w))}

/* ---------- 3D globe ---------- */
function makeEarth(W){
var H=W/2,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),s=W/1440,p=new Path2D(LAND);
var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3d070c');g.addColorStop(.5,'#5e0b12');g.addColorStop(1,'#3d070c');x.fillStyle=g;x.fillRect(0,0,W,H);
x.save();x.scale(s,s);
var lg=x.createLinearGradient(0,0,0,720);[[0,'#f3e2ab'],[.12,'#e9cb7c'],[.3,'#dab65c'],[.5,'#cfa23f'],[.7,'#dab65c'],[.88,'#e9cb7c'],[1,'#f3e2ab']].forEach(function(a){lg.addColorStop(a[0],a[1])});
[0,-1440].forEach(function(dx){x.save();x.translate(dx,0);x.fillStyle=lg;x.fill(p);x.save();x.clip(p);
for(var i=0;i<(W>1500?7000:3000);i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.07)';x.fillRect(Math.random()*1500,Math.random()*720,2+Math.random()*3,1.2+Math.random()*2)}
x.restore();x.strokeStyle='rgba(255,243,205,.55)';x.lineWidth=.9;x.stroke(p);x.restore()});
x.restore();return c}
function loadScript(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function initGlobe(){
var wrap=$('#gwrap'),cv=$('#gcv'),renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:!mobile,alpha:true,powerPreference:'high-performance'})}catch(e){why='WebGL: '+(e&&e.message);return null}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile?1.5:2));renderer.outputEncoding=THREE.sRGBEncoding;
var V=THREE.Vector3,scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,50),BASEZ=3.25;cam.position.set(0,0,BASEZ);
var root=new THREE.Group(),tilt=new THREE.Group(),globe=new THREE.Group();scene.add(root);root.add(tilt);tilt.add(globe);
var tex=new THREE.CanvasTexture(makeEarth(mobile?1024:2048));tex.encoding=THREE.sRGBEncoding;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
var earth=new THREE.Mesh(new THREE.SphereGeometry(1,mobile?48:72,mobile?32:48),new THREE.MeshPhongMaterial({map:tex,shininess:9,specular:0x222222}));globe.add(earth);
root.add(new THREE.Mesh(new THREE.SphereGeometry(1.14,48,32),new THREE.ShaderMaterial({vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;void main(){float i=pow(max(0.,.74-dot(vN,vec3(0.,0.,1.))),3.);gl_FragColor=vec4(1.,.80,.76,clamp(i*1.6,0.,1.));}',side:THREE.BackSide,transparent:true,depthWrite:false})));
scene.add(new THREE.AmbientLight(0xffffff,.66));var dl=new THREE.DirectionalLight(0xffffff,.95);dl.position.set(-2,1.6,3);scene.add(dl);
function v3(ll){var la=ll[1]*Math.PI/180,lo=ll[0]*Math.PI/180;return new V(Math.cos(la)*Math.cos(lo),Math.sin(la),-Math.cos(la)*Math.sin(lo))}
var pts={},hitList=[earth],gd=new THREE.SphereGeometry(.011,10,10),gp=new THREE.SphereGeometry(.035,8,8),gr=new THREE.RingGeometry(.02,.027,40);
placeKeys.forEach(function(n){var v=v3(C[n]),g=new THREE.Group();g.position.copy(v);g.quaternion.setFromUnitVectors(new V(0,0,1),v);
var dot=new THREE.Mesh(gd,new THREE.MeshBasicMaterial({color:0xFFF4DA}));dot.position.z=.003;
var ring=new THREE.Mesh(gr,new THREE.MeshBasicMaterial({color:0xFFFFFF,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));ring.position.z=.002;ring.visible=false;
var pick=new THREE.Mesh(gp,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));pick.userData.n=n;
g.add(dot,ring,pick);globe.add(g);hitList.push(pick);pts[n]={v:v,dot:dot,ring:ring,ph:Math.random()}});
var labs={},labelOn={},hover=null;
function lab(n){if(!labs[n]){var d=el('div','glabel',L(n));wrap.appendChild(d);labs[n]=d}return labs[n]}
function setSel(names){Object.keys(pts).forEach(function(n){var s=names.indexOf(n)>-1||n===O,p=pts[n];p.dot.material.color.setHex(s?0xD71920:0xFFF4DA);p.dot.scale.setScalar(s?(n===O?1.6:1.9):1);p.ring.visible=s;p.sel=s})}
function setLabels(names){labelOn={};labelOn[O]=1;names.forEach(function(n){labelOn[n]=1});Object.keys(labelOn).forEach(lab)}
var routes=[];
function clearRoutes(){routes.forEach(function(r){globe.remove(r.tube);globe.remove(r.plane);r.tube.geometry.dispose();r.tube.material.dispose()});routes=[]}
function slerp(a,b,t,ang){var s=Math.sin(ang);if(s<1e-4)return a.clone();return a.clone().multiplyScalar(Math.sin((1-t)*ang)/s).add(b.clone().multiplyScalar(Math.sin(t*ang)/s))}
function plane(){var m=new THREE.MeshBasicMaterial({color:0xffffff}),g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.006,.004,.06,8),new THREE.MeshBasicMaterial({color:0xD71920}));b.rotation.x=Math.PI/2;
var w=new THREE.Mesh(new THREE.BoxGeometry(.065,.002,.017),m);w.position.z=-.004;var t=new THREE.Mesh(new THREE.BoxGeometry(.022,.002,.01),m);t.position.z=-.026;var f=new THREE.Mesh(new THREE.BoxGeometry(.002,.014,.01),new THREE.MeshBasicMaterial({color:0x171717}));f.position.set(0,.007,-.026);
g.add(b,w,t,f);g.scale.setScalar(1.25);return g}
function addRoute(a,b){if(!pts[a]||!pts[b]||a===b)return;var va=pts[a].v,vb=pts[b].v,ang=Math.acos(clamp(va.dot(vb),-1,1)),lift=.04+.22*ang/Math.PI,N=64,cp=[];
for(var i=0;i<=N;i++){var t=i/N;cp.push(slerp(va,vb,t,ang).multiplyScalar(1.006+lift*Math.sin(Math.PI*t)))}
var curve=new THREE.CatmullRomCurve3(cp),tube=new THREE.Mesh(new THREE.TubeGeometry(curve,N,.0065,5,false),new THREE.MeshBasicMaterial({color:0xFFFFFF})),pl=plane();
tube.geometry.setDrawRange(0,0);pl.visible=false;globe.add(tube,pl);routes.push({tube:tube,total:tube.geometry.index.count,curve:curve,plane:pl,t0:performance.now()+(routes.length*120)})}
function updRoutes(now){var X=new V(),Y=new V(),Z=new V();routes.forEach(function(r){var e=(now-r.t0)/1000;if(e<0)return;var d=clamp(e/1.2,0,1);r.tube.geometry.setDrawRange(0,Math.floor(r.total*d));
if(e>.25){var t=((e-.25)/4.5)%1,p=r.curve.getPointAt(t),n=r.curve.getPointAt(Math.min(1,t+.01));Z.copy(n).sub(p).normalize();Y.copy(p).normalize();X.crossVectors(Y,Z).normalize();Y.crossVectors(Z,X).normalize();
r.plane.position.copy(p);r.plane.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));r.plane.visible=t<=d}})}
var intro=false,drag=false,moved=0,lx=0,ly=0,vel={x:0,y:0},auto=!rm,hasSel=false,resumeT,px=0,py=0,vis=true;
function angd(a,b){var d=(a-b)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d}
function tweenTo(ry,tx,z,d){vel.x=vel.y=0;auto=false;clearTimeout(resumeT);var y=globe.rotation.y+angd(ry,globe.rotation.y);
if(window.gsap&&!rm){gsap.to(globe.rotation,{y:y,duration:d,ease:'power3.inOut',overwrite:true});gsap.to(tilt.rotation,{x:tx,duration:d,ease:'power3.inOut',overwrite:true});gsap.to(cam.position,{z:z,duration:d,ease:'power3.inOut',overwrite:true})}else{globe.rotation.y=y;tilt.rotation.x=tx;cam.position.z=z}}
function focusNames(names,zmin){var c=new V(),vs=names.map(function(n){return pts[n].v});vs.forEach(function(v){c.add(v)});if(c.lengthSq()<1e-6)return;c.normalize();var sp=0;vs.forEach(function(v){sp=Math.max(sp,Math.acos(clamp(c.dot(v),-1,1)))});
tweenTo(-Math.atan2(c.x,c.z),clamp(Math.asin(c.y),-1.1,1.1),Math.min(3.6,(zmin||2.15)+sp*1.25),1.7)}
function screenOf(n){var w=pts[n].v.clone().applyMatrix4(globe.matrixWorld),f=w.clone().normalize().dot(cam.position.clone().sub(w).normalize())>.12,p=w.project(cam);return{x:(p.x+1)/2*cv.clientWidth,y:(1-p.y)/2*cv.clientHeight,vis:f}}
function tipAt(n){var p=screenOf(n);if(!p.vis)return;var r=cv.getBoundingClientRect(),X=r.left+p.x,Y=r.top+p.y;showTip(n,{getBoundingClientRect:function(){return{left:X,top:Y,right:X,bottom:Y,width:0,height:0}}})}
var api={ready:true,onPick:null};
api.select=function(names,pairs){hasSel=true;setSel(names);clearRoutes();setLabels(names.length<=6?names:[]);pairs.slice(0,12).forEach(function(p){addRoute(p[0],p[1])});if(names.length)focusNames(names,2.15);
if(names.length===1){var n=names[0];setTimeout(function(){if(hasSel&&!drag&&labelOn[n])tipAt(n)},2000)}};
api.route=function(a,b){hasSel=true;setSel([a,b]);clearRoutes();setLabels([a,b]);addRoute(a,b);var ang=Math.acos(clamp(pts[a].v.dot(pts[b].v),-1,1));focusNames([a,b],2.5+ang*.15)};
api.reset=function(){hasSel=false;hideTip();setSel([]);clearRoutes();setLabels([]);tweenTo(globe.rotation.y,.3,BASEZ,1.4);resumeT=setTimeout(function(){auto=!rm},1600)};
api.relabel=function(){Object.keys(labs).forEach(function(n){labs[n].textContent=L(n)})};
var ray=new THREE.Raycaster(),mv=new THREE.Vector2();
cv.addEventListener('pointerdown',function(e){drag=true;moved=0;lx=e.clientX;ly=e.clientY;vel.x=vel.y=0;if(window.gsap)gsap.killTweensOf([globe.rotation,tilt.rotation,cam.position]);auto=false;clearTimeout(resumeT);try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.classList.add('grab');wrap.classList.add('used');hideTip()});
cv.addEventListener('pointermove',function(e){if(drag){var dx=e.clientX-lx,dy=e.clientY-ly,k=cam.position.z/BASEZ;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);vel.x=dx*.0055*k;vel.y=dy*.0042*k;globe.rotation.y+=vel.x;tilt.rotation.x=clamp(tilt.rotation.x+vel.y,-1.1,1.1);return}
if(e.pointerType!=='mouse')return;var r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);var h=ray.intersectObjects(hitList,false)[0],n=h&&h.object.userData.n?h.object.userData.n:null;
if(n!==hover){hover=n;cv.style.cursor=n?'pointer':'';if(n){lab(n);tipAt(n)}else hideTip()}});
cv.addEventListener('pointerup',function(){drag=false;cv.classList.remove('grab');if(moved<6&&hover&&api.onPick)api.onPick(hover);else if(!hasSel&&!rm){clearTimeout(resumeT);resumeT=setTimeout(function(){auto=true},2500)}});
cv.addEventListener('pointercancel',function(){drag=false;cv.classList.remove('grab')});
cv.addEventListener('pointerleave',function(){if(hover){hover=null;hideTip()}});
window.addEventListener('pointermove',function(e){px=e.clientX/window.innerWidth-.5;py=e.clientY/window.innerHeight-.5},{passive:true});
function size(){var w=wrap.clientWidth||1,h=wrap.clientHeight||1,mob=window.innerWidth<=900,gdT=mob?Math.min(w*.9,430):Math.min(h*.8,w*.62),cy=mob?78+Math.min(window.innerWidth*.96,450)/2:h*.47;
renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=36;cam.updateProjectionMatrix();BASEZ=h/(gdT*Math.tan(18*Math.PI/180));root.position.y=(h/2-cy)/(gdT/2);
wrap.style.setProperty('--gd',gdT+'px');wrap.style.setProperty('--gcy',cy+'px');if(!hasSel&&!intro)cam.position.z=BASEZ}
if(window.ResizeObserver)new ResizeObserver(size).observe(wrap);else window.addEventListener('resize',size);size();
if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(wrap);
globe.rotation.y=2.94;tilt.rotation.x=.3;setSel([]);setLabels([]);
if(window.gsap&&!rm){intro=true;cam.position.z=BASEZ*1.9;globe.rotation.y=1.2;gsap.to(cam.position,{z:BASEZ,duration:2.6,ease:'power3.out',onComplete:function(){intro=false;cam.position.z=BASEZ}});gsap.to(globe.rotation,{y:2.94,duration:2.8,ease:'power3.out'})}
var last=0,first=true;
function loop(t){requestAnimationFrame(loop);if(!vis||document.hidden)return;var dt=Math.min(.05,(t-last)/1000);last=t;
if(drag){vel.x*=.8;vel.y*=.8}else if(Math.abs(vel.x)>1e-5||Math.abs(vel.y)>1e-5){globe.rotation.y+=vel.x;tilt.rotation.x=clamp(tilt.rotation.x+vel.y,-1.1,1.1);vel.x*=.95;vel.y*=.95}else if(auto){globe.rotation.y+=dt*.09}
root.rotation.y+=((rm?0:px*.12)-root.rotation.y)*.05;root.rotation.x+=((rm?0:-py*.08)-root.rotation.x)*.05;
var now=performance.now();Object.keys(pts).forEach(function(n){var p=pts[n];if(p.sel){var ph=((now/1000)*.8+p.ph)%1;p.ring.scale.setScalar(1+ph*1.9);p.ring.material.opacity=.75*(1-ph)}});
updRoutes(now);scene.updateMatrixWorld();
Object.keys(labs).forEach(function(n){var d=labs[n];if(!(labelOn[n]||hover===n)){d.style.display='none';return}var p=screenOf(n);if(!p.vis){d.style.display='none';return}d.style.display='block';d.style.transform='translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px) translate(-50%,-160%)'});
renderer.render(scene,cam);if(first){first=false;$('#gload').classList.add('off');wrap.classList.add('on')}}
requestAnimationFrame(loop);
return api}
function loadAny(urls){return urls.reduce(function(p,u){return p.catch(function(){return loadScript(u)})},Promise.reject())}
function fallback2D(){var cv=$('#gcv'),wrap=$('#gwrap'),ctx=null;try{ctx=cv.getContext('2d')}catch(e){}if(!ctx)return;
$('#hero').classList.add('fb');
var tw=1024,th=512,td=makeEarth(tw).getContext('2d').getImageData(0,0,tw,th).data,N=mobile?280:360,off=document.createElement('canvas');off.width=off.height=N;
var oc=off.getContext('2d'),img=oc.createImageData(N,N),px=img.data,ry=2.94,tx=.3,drag=false,lx=0,ly=0,last=0,dpr=Math.min(window.devicePixelRatio||1,2);
cv.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',function(e){if(!drag)return;ry+=(e.clientX-lx)*.006;tx=clamp(tx+(e.clientY-ly)*.004,-1.1,1.1);lx=e.clientX;ly=e.clientY});
cv.addEventListener('pointerup',function(){drag=false});cv.addEventListener('pointercancel',function(){drag=false});
function frame(t){requestAnimationFrame(frame);if(document.hidden||t-last<33)return;last=t;if(!drag&&!rm)ry+=.004;
var w=cv.clientWidth||1,h=cv.clientHeight||1,mob=window.innerWidth<=900,gd=mob?Math.min(w*.9,430):Math.min(h*.8,w*.62),cy=mob?78+Math.min(window.innerWidth*.96,450)/2:h*.47;
if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
wrap.style.setProperty('--gd',gd+'px');wrap.style.setProperty('--gcy',cy+'px');
var cs=Math.cos(ry),sn=Math.sin(ry),ct=Math.cos(tx),st=Math.sin(tx),R=N/2;
for(var y=0;y<N;y++)for(var x=0;x<N;x++){var nx=(x+.5-R)/R,ny=(R-y-.5)/R,r2=nx*nx+ny*ny,i=(y*N+x)*4;if(r2>1){px[i+3]=0;continue}
var nz=Math.sqrt(1-r2),y1=ny*ct+nz*st,z1=-ny*st+nz*ct,gx=nx*cs-z1*sn,gz=nx*sn+z1*cs,lat=Math.asin(y1),lon=Math.atan2(-gz,gx),
u=Math.min(tw-1,((lon+Math.PI)/(2*Math.PI)*tw)|0),v=Math.min(th-1,((Math.PI/2-lat)/Math.PI*th)|0),j=(v*tw+u)*4,sh=.45+.55*Math.max(0,-.45*nx+.4*ny+.8*nz);
px[i]=td[j]*sh;px[i+1]=td[j+1]*sh;px[i+2]=td[j+2]*sh;px[i+3]=255}
oc.putImageData(img,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
var g=ctx.createRadialGradient(w/2,cy,gd/2*.98,w/2,cy,gd/2*1.14);g.addColorStop(0,'rgba(255,205,195,.5)');g.addColorStop(1,'rgba(255,205,195,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
ctx.drawImage(off,w/2-gd/2,cy-gd/2,gd,gd)}
requestAnimationFrame(frame);wrap.classList.add('on')}
function globeFail(r){$('#gload').classList.add('off');$('#gfall').hidden=false;$('#gwhy').textContent=r||why||'';try{console.warn('Globe fallback:',r||why)}catch(e){}fallback2D()}
Promise.all([loadAny(['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js','https://unpkg.com/three@0.128.0/build/three.min.js']),loadAny(['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js','https://cdn.jsdelivr.net/npm/gsap@3.12.2/dist/gsap.min.js']).catch(function(){})]).then(function(){var a=null;try{a=initGlobe()}catch(e){why='init: '+(e&&e.message);a=null}
if(a){G=a;G.onPick=function(n){pickPlace(n)}}else globeFail(why||'WebGL unavailable')}).catch(function(){globeFail('3D library could not be loaded')});
window.addEventListener('scroll',hideTip,{passive:true});

/* ---------- search ---------- */
var q=$('#q'),sug=$('#sug'),res=$('#res'),act=-1,tdeb;
function exactKey(v){var f=null;all.forEach(function(x){if(L(x).toLowerCase()===v||x.toLowerCase()===v)f=x});return f}
function matches(v){var mi=[];P.forEach(function(k,i){if(hit(k,v))mi.push(i)});return mi}
function grid(mi){var w=rail();mi.forEach(function(i){w.rail.appendChild(card(P[i]))});return w}
function miss(tq){var ms=lang==='ms',b=el('div','miss');b.appendChild(el('p',null,ms?'Kami belum ada pakej tetap ke '+tq+'. Beritahu kami apa yang anda fikirkan dan kami akan cuba aturkan.':'We don\u2019t have a set trip to '+tq+' yet. Tell us what you have in mind and we\u2019ll try to arrange it.'));var a=el('a','btn',ms?'Minta pakej khas':'Ask for a custom trip');a.href='#enquire';b.appendChild(a);return b}
function render(){
var v=q.value.trim().toLowerCase(),ms=lang==='ms';res.textContent='';sug.textContent='';act=-1;
if(!v){sug.hidden=true;q.setAttribute('aria-expanded','false');return []}
function pos(x){var a=x.toLowerCase().indexOf(v),b=(TR[x]||'').toLowerCase().indexOf(v);a=a<0?99:a;b=b<0?99:b;return Math.min(a,b)}
var s=all.filter(function(x){return pos(x)===0}).concat(all.filter(function(x){var p=pos(x);return p>0&&p<99})).slice(0,6);
s.forEach(function(x){var li=el('li',null,L(x));li.dataset.k=x;li.setAttribute('role','option');var c=P.filter(function(k){return ks(k).indexOf(x)>-1}).length;li.appendChild(el('small',null,c+(ms?' pakej':(c>1?' trips':' trip'))));li.addEventListener('mousedown',function(e){e.preventDefault();pick(x)});sug.appendChild(li)});
sug.hidden=!s.length;q.setAttribute('aria-expanded',String(!sug.hidden));
var mi=matches(v),tq='\u201c'+q.value.trim()+'\u201d';
if(mi.length){res.appendChild(el('p','cnt',ms?mi.length+' pakej sepadan dengan '+tq:mi.length+(mi.length>1?' trips match ':' trip matches ')+tq));res.appendChild(grid(mi))}else res.appendChild(miss(tq));
return mi}
function apply(mi,key){if(!G.ready)return;if(!mi.length){G.reset();return}
var names=[],pairs=[];
if(key&&C[key]&&key!==O){names=[key];pairs=[[O,key]]}
else mi.forEach(function(i){P[i].pl.forEach(function(x){if(names.indexOf(x)<0)names.push(x)});var f=P[i].pl[0];if(!pairs.some(function(p){return p[1]===f}))pairs.push([O,f])});
G.select(names,pairs)}
function pick(x){q.value=L(x);var mi=render();sug.hidden=true;q.setAttribute('aria-expanded','false');apply(mi,x)}
function pickPlace(n){pick(n)}
q.addEventListener('input',function(){var mi=render();clearTimeout(tdeb);tdeb=setTimeout(function(){var v=q.value.trim().toLowerCase();if(!v){if(G.ready)G.reset();return}apply(mi,exactKey(v))},450)});
q.addEventListener('focus',function(){if(q.value)render()});
q.addEventListener('keydown',function(e){var li=sug.children;
if(!sug.hidden&&li.length){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;for(var i=0;i<li.length;i++)li[i].className=i===act?'on':'';return}
if(e.key==='Enter'){e.preventDefault();pick(li[act<0?0:act].dataset.k);return}if(e.key==='Escape'){sug.hidden=true;return}}
if(e.key==='Enter'){e.preventDefault();var v=q.value.trim().toLowerCase();if(v)apply(render(),exactKey(v));sug.hidden=true}});
q.addEventListener('blur',function(){sug.hidden=true});
document.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){pick(b.getAttribute('data-q'))})});
var expSec=$('#explore'),badge=$('#rbadge');
new MutationObserver(function(){var c=res.querySelector('.cnt');expSec.hidden=!res.firstChild;badge.hidden=!c;if(c)badge.textContent=c.textContent+' \u2193'}).observe(res,{childList:true});
var hdr=$('#hdr'),heroEl=$('#hero');function hs(){hdr.classList.toggle('solid',window.scrollY>heroEl.offsetHeight-110)}window.addEventListener('scroll',hs,{passive:true});hs();
function fullReset(){q.value='';sug.hidden=true;res.textContent='';$('#rt').value='';if(G.ready)G.reset()}
$('#greset').addEventListener('click',fullReset);

/* ---------- route planner ---------- */
function fillRoute(){var rf=$('#rf'),rt=$('#rt'),a=rf.value||O,b=rt.value||'',keys=placeKeys.slice().sort(function(x,y){return L(x).localeCompare(L(y))});rf.textContent='';rt.textContent='';
keys.forEach(function(k){var o=el('option',null,L(k));o.value=k;rf.appendChild(o)});
var d=el('option',null,I[lang].r_pick);d.value='';rt.appendChild(d);
keys.filter(function(k){return k!==O}).forEach(function(k){var o=el('option',null,L(k));o.value=k;rt.appendChild(o)});rf.value=a;rt.value=b}
function showRoute(a,b){q.value='';sug.hidden=true;var mi=[];P.forEach(function(k,i){if(k.pl.indexOf(b)>-1)mi.push(i)});res.textContent='';
res.appendChild(el('p','cnt',L(a)+' \u2192 '+L(b)));res.appendChild(el('p','rnote',I[lang].note_r));
if(mi.length)res.appendChild(grid(mi));else res.appendChild(miss('\u201c'+L(b)+'\u201d'));
if(G.ready)G.route(a,b)}
$('#rgo').addEventListener('click',function(){var a=$('#rf').value,b=$('#rt').value;if(!b||a===b){$('#rt').focus();return}showRoute(a,b)});

/* ---------- enquiry (WhatsApp) ---------- */
$('#go').addEventListener('click',function(){var g=function(i){return $('#'+i).value.trim()},ms=lang==='ms';
if(!g('n')||!g('d')){$('#ferr').hidden=false;($('#n').value?$('#d'):$('#n')).focus();return}$('#ferr').hidden=true;
var dt=[g('t1'),g('t2')].filter(Boolean).join(' - ')||'-',L1=ms?['Hai Sani Travel, saya ingin sebut harga.','Nama','Nombor telefon','Destinasi','Tarikh perjalanan','Bilangan pelancong','Bajet','Permintaan tambahan']:['Hi Sani Travel, I\u2019d like a quote.','Name','Contact number','Destination','Travel dates','Travellers','Budget','Additional requests'];
var m=[L1[0],L1[1]+': '+g('n'),L1[2]+': '+(g('cp')||'-'),L1[3]+': '+g('d'),L1[4]+': '+dt,L1[5]+': '+(g('p')||'-'),L1[6]+': '+(g('b')||'-'),L1[7]+': '+(g('m')||'-')].join('\n');
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')});

/* ---------- language ---------- */
var I={
en:{h1:'The world is waiting.',hp:'Discover destinations, explore experiences and let us take care of your journey.',ph:'Search a destination, e.g. Langkawi or Bali',pop:'Popular:',n1:'Explore',n2:'Packages',n3:'Journey',n4:'Enquire',ft_e:'Featured',ft_h:'Spiritual journeys',ft_s:'Umrah and Hajj packages from Sani Travel.',j_e:'How it works',q_e:'Contact',pl_h:'Plan a route',res_h:'Your results',ex_h:'Explore the world',ex_s:'Drag the globe, click a marker, or plan a route from anywhere on the map.',r_from:'From',r_to:'To',r_go:'Show route',r_pick:'Choose destination',reset:'Reset view',hint:'Drag to rotate',gfail:'Showing a simplified globe because 3D is not available on this device. Search and packages still work.',note_r:'Routes are illustrative only. Flight schedules, airlines and prices are not shown.',pk_e:'Packages',pk_h:'Find your next trip',pk_s:'Sample packages for the draft. Real destinations, dates and prices come from Sani Travel.',j_h:'One booking, start to finish',j_s:'Because we are part of Sani Express, your coach to the airport and your whole trip are planned together.',s1h:'Tell us where',s1p:'Send your dates, group size and budget. We reply the same day.',s2h:'We price it all',s2p:'Flights, hotels, tours and coach transfers in one clear quote.',s3h:'Board and go',s3p:'Pay once, get your itinerary, and meet your coach at the terminal.',q_h:'Ask for a quote',q_s:'This opens WhatsApp with your details filled in.',l_n:'Your name',l_c:'Contact number',l_d:'Destination',l_t1:'Departure date',l_t2:'Return date',l_p:'Travellers',l_b:'Budget (RM)',l_m:'Additional requests',send:'Send on WhatsApp',ferr:'Please add your name and destination.',note:'Draft: replace the placeholder number with Sani Travel\u2019s real WhatsApp line.',foot:'Sani Travel Sdn Bhd, a subsidiary of Sani Express \u00b7 Placeholder address \u00b7 hello@sanitravel.example \u00b7 Draft concept, not the final site \u00b7 Destination photos from Wikipedia',map:'Interactive 3D globe of Sani Travel destinations',lang:'Tukar ke Bahasa Melayu',title:'Sani Travel \u2014 The world is waiting'},
ms:{h1:'Dunia sedang menanti.',hp:'Terokai destinasi, nikmati pengalaman dan biar kami uruskan perjalanan anda.',ph:'Cari destinasi, cth. Langkawi atau Bali',pop:'Popular:',n1:'Teroka',n2:'Pakej',n3:'Perjalanan',n4:'Pertanyaan',ft_e:'Pilihan utama',ft_h:'Perjalanan rohani',ft_s:'Pakej Umrah dan Haji daripada Sani Travel.',j_e:'Cara ia berfungsi',q_e:'Hubungi kami',pl_h:'Rancang laluan',res_h:'Keputusan anda',ex_h:'Teroka dunia',ex_s:'Seret glob, klik penanda, atau rancang laluan dari mana-mana lokasi di peta.',r_from:'Dari',r_to:'Ke',r_go:'Papar laluan',r_pick:'Pilih destinasi',reset:'Set semula',hint:'Seret untuk putar',gfail:'Glob ringkas dipaparkan kerana 3D tidak tersedia pada peranti ini. Carian dan pakej masih berfungsi.',note_r:'Laluan hanyalah gambaran. Jadual penerbangan, syarikat penerbangan dan harga tidak dipaparkan.',pk_e:'Pakej',pk_h:'Cari percutian seterusnya',pk_s:'Pakej contoh untuk draf ini. Destinasi, tarikh dan harga sebenar datang daripada Sani Travel.',j_h:'Satu tempahan, dari mula hingga akhir',j_s:'Kerana kami sebahagian daripada Sani Express, bas anda ke lapangan terbang dan seluruh perjalanan anda dirancang bersama.',s1h:'Beritahu kami ke mana',s1p:'Hantar tarikh, bilangan orang dan bajet anda. Kami balas pada hari yang sama.',s2h:'Kami kira semuanya',s2p:'Penerbangan, hotel, lawatan dan pemindahan bas dalam satu sebut harga yang jelas.',s3h:'Bayar dan berlepas',s3p:'Bayar sekali, terima jadual perjalanan anda, dan temui bas anda di terminal.',q_h:'Minta sebut harga',q_s:'Ini akan membuka WhatsApp dengan butiran anda sudah diisi.',l_n:'Nama anda',l_c:'Nombor telefon',l_d:'Destinasi',l_t1:'Tarikh bertolak',l_t2:'Tarikh pulang',l_p:'Pelancong',l_b:'Bajet (RM)',l_m:'Permintaan tambahan',send:'Hantar melalui WhatsApp',ferr:'Sila isi nama dan destinasi anda.',note:'Draf: gantikan nombor sementara dengan talian WhatsApp sebenar Sani Travel.',foot:'Sani Travel Sdn Bhd, anak syarikat Sani Express \u00b7 Alamat sementara \u00b7 hello@sanitravel.example \u00b7 Konsep draf, bukan laman akhir \u00b7 Gambar destinasi daripada Wikipedia',map:'Glob 3D interaktif destinasi Sani Travel',lang:'Switch to English',title:'Sani Travel \u2014 Dunia sedang menanti'}};
function splitH1(t){var h=$('h1');h.setAttribute('aria-label',t);h.textContent='';var ws=t.split(' '),n=0;ws.forEach(function(w,wi){var s=el('span','wd');s.setAttribute('aria-hidden','true');w.split('').forEach(function(c){var e=el('span',c==='.'?'ch rd':'ch',c);e.style.setProperty('--i',n++);s.appendChild(e)});h.appendChild(s);if(wi<ws.length-1)h.appendChild(document.createTextNode(' '))})}
function setLang(l){hideTip();var old=lang;lang=l;var D=I[l];document.documentElement.lang=l;document.title=D.title;
document.querySelectorAll('[data-i]').forEach(function(e){var k=e.getAttribute('data-i');if(k!=='h1'&&D[k]!=null)e.textContent=D[k]});
document.querySelectorAll('[data-p]').forEach(function(e){e.placeholder=D[e.getAttribute('data-p')]});
q.setAttribute('aria-label',D.ph);$('#gcv').setAttribute('aria-label',D.map);
var bt=$('#lang');bt.setAttribute('data-l',l);bt.setAttribute('aria-label',D.lang);bt.title=D.lang;
document.querySelectorAll('.chips button').forEach(function(b){b.textContent=L(b.getAttribute('data-q'))});
splitH1(D.h1);renderFeat();renderFeatured();fillRoute();if(G.relabel)G.relabel();
var cur=q.value.trim().toLowerCase();
if(cur){var kk=null;all.forEach(function(x){var o=old==='ms'?(TR[x]||x):x;if(o.toLowerCase()===cur)kk=x});if(kk)q.value=L(kk);render();sug.hidden=true}
try{localStorage.setItem('sani-lang',l)}catch(e){}}
$('#lang').addEventListener('click',function(){setLang(lang==='en'?'ms':'en')});
var saved=null;try{saved=localStorage.getItem('sani-lang')}catch(e){}
renderFeat();renderFeatured();fillRoute();
if(saved==='ms')setLang('ms');else splitH1(I.en.h1);

})();
