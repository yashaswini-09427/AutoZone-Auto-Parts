'use strict';
/* ===== Images ===== */
// One drawing per product (p1–p20), in product order. Shapes use a 400×280 canvas.
const c=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const r=(x,y,w,h,q=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/>`;
const d=p=>`<path d="${p}"/>`;
const tyre=c(200,120,88)+c(200,120,48)+c(200,120,12);
const bottle=d('M165 45h45v30l30 25v110h-105V100l30-25zM135 130h105M135 175h105');
const ART=[
  r(145,55,110,140,20)+d('M145 80h110M145 170h110M170 80v90M200 80v90M230 80v90')+r(175,35,50,20),
  r(85,70,230,110,14)+d('M115 80v90M145 80v90M175 80v90M205 80v90M235 80v90M265 80v90'),
  [110,170,230,290].map(x=>r(x-13,70,26,70)+d(`M${x} 30v40M${x-8} 140v45h16v-45M${x} 185v18h14`)).join(''),
  bottle+r(175,145,25,15,3),
  c(135,80,38)+c(270,160,50)+d('M135 42L285 112M98 92L232 196'),
  d('M95 80q105-55 210 0l-15 55q-90-40-180 0zM110 165q90-45 180 0l-10 40q-80-30-160 0z'),
  c(160,120,80)+c(160,120,30)+c(260,130,70)+c(260,130,25),
  tyre+d('M200 32v40M200 168v40M112 120h40M248 120h40'),
  tyre+c(200,120,68)+d('M138 58l28 28M262 58l-28 28M138 182l28-28M262 182l-28-28'),
  bottle+d('M188 125q-28 35 0 45q28-10 0-45'),
  [105,235].map(x=>d(`M${x} 90h60l-8 60h-44zM${x+15} 150v45h30v-45M${x+10} 70l-8-25M${x+30} 65V38M${x+50} 70l8-25`)).join(''),
  c(135,120,55)+c(135,120,30)+c(265,120,55)+c(265,120,30)+d('M135 175q65 45 130 0'),
  r(100,85,200,120)+r(125,60,40,25,3)+r(235,60,40,25,3)+d('M130 130h30M145 115v30M240 130h30'),
  d('M95 100h70l60-45v140l-60-45H95zM255 90q30 35 0 70M285 70q50 55 0 110'),
  r(95,70,210,115,18)+c(200,128,42)+c(200,128,18)+d('M180 70l10-35h20l10 35'),
  d('M90 50h85l15 155H80zM225 50h85l10 155H210zM100 90h70M230 90h70'),
  r(155,30,90,55,25)+d('M145 90h110l15 80H130zM125 172h150v35H125zM190 90l-5 80M210 90l5 80'),
  r(150,30,100,160,16)+d('M175 50h50')+c(200,208,22),
  r(95,65,150,135,20)+c(170,120,38)+d('M170 120l22-20M245 150q70 0 60-80M290 70h30'),
  d('M70 100h260M70 150h260M110 75v100M200 75v100M290 75v100M100 175v30M300 175v30')
];
const CAT_ART={engine:ART[2],brakes:ART[6],lights:ART[11],access:ART[18]};
const svg=(shape,label)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280"><rect width="400" height="280" fill="#eef2f6"/><g fill="none" stroke="#1A3C5E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${shape}</g><rect y="232" width="400" height="48" fill="#1A3C5E"/><text x="200" y="262" fill="#fff" font-family="Arial" font-size="18" text-anchor="middle">${label.replace(/&/g,'&amp;')}</text></svg>`;
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s);

/* ===== Data ===== */
const CATS = {engine:'Engine Parts', brakes:'Brakes & Tires', lights:'Lighting & Electrical', access:'Car Accessories'};
const VEHICLES = {'Maruti Suzuki':['Swift','Baleno'], Hyundai:['i20','Creta'], Tata:['Nexon','Punch'], Honda:['City','Amaze'], Mahindra:['XUV700','Scorpio-N']};
const ALL = Object.values(VEHICLES).flat();
const HATCH = ['Swift','Baleno','i20','Punch','Amaze'], SUV = ['Creta','Nexon','XUV700','Scorpio-N'];
// [name, category, brand, price ₹, rating, compatible models, description]
// Brands, prices, ratings and fitment are sample data.
const PRODUCTS = [
 ['Engine Oil Filter','engine','Torqon',349,4.5,ALL,'Spin-on filter that traps fine particles between oil changes.'],
 ['Cabin-Safe Air Filter','engine','Aeroflux',599,4.3,HATCH,'Pleated panel filter for steady airflow and clean intake.'],
 ['Iridium Spark Plugs (4)','engine','Sparkline',1799,4.7,[...HATCH,'City','Creta'],'Fine-tip plugs for petrol engines, with quick cold starts.'],
 ['Synthetic Engine Oil 5W-30, 4 L','engine','Torqon',2899,4.6,ALL,'Fully synthetic oil. Check your owner manual for the grade.'],
 ['Timing Belt Kit','engine','Gearwell',3499,4.2,['City','Amaze','i20'],'Belt and tensioner supplied together.'],
 ['Ceramic Front Brake Pads','brakes','Stoprite',1899,4.6,HATCH,'Low-dust ceramic compound with wear indicator.'],
 ['Vented Brake Disc Pair','brakes','Stoprite',4299,4.4,SUV,'Vented rotors that shed heat on long descents.'],
 ['Tubeless Tyre 185/65 R15','brakes','Gripmax',5299,4.3,['Swift','Baleno','Amaze'],'All-season tread. Match the size on your tyre sidewall.'],
 ['SUV Tyre 215/60 R17','brakes','Gripmax',8999,4.5,['Creta','XUV700'],'Quiet highway tread for mid-size SUVs.'],
 ['DOT 4 Brake Fluid, 500 ml','brakes','Stoprite',449,4.4,ALL,'High boiling point fluid for disc and drum systems.'],
 ['LED Headlight Bulbs H4','lights','Lumora',2199,4.4,HATCH,'6000K pair. Check local road rules and beam alignment.'],
 ['Fog Lamp Set','lights','Lumora',1599,4.1,SUV,'Weather-sealed lamps with wiring harness.'],
 ['Maintenance-Free Battery 45 Ah','lights','Voltedge',5499,4.6,HATCH,'Sealed battery. Confirm terminal layout before fitting.'],
 ['Dual-Tone Horn Set','lights','Voltedge',899,4.0,ALL,'Weather-resistant 12 V pair.'],
 ['Full HD Dash Camera','lights','Lumora',3999,4.5,ALL,'1080p recording with loop storage and G-sensor.'],
 ['All-Weather Floor Mats','access','Cabinco',1999,4.3,ALL,'Raised-edge mats, trim to fit and easy to rinse.'],
 ['Leatherette Seat Covers','access','Cabinco',6499,4.2,HATCH,'Five-seat set with airbag-friendly side seams.'],
 ['Magnetic Phone Mount','access','Aeroflux',499,4.1,ALL,'Vent mount with a firm magnetic hold.'],
 ['Digital Tyre Inflator','access','Gripmax',2499,4.7,ALL,'12 V inflator with auto cut-off and gauge.'],
 ['Roof Carrier Rack','access','Gearwell',7499,4.2,SUV,'Steel carrier for luggage. Follow your roof load limit.']
].map(([name,cat,brand,price,rating,fits,desc],i)=>({id:i+1,name,cat,brand,price,rating,fits,desc,img:`assets/p${i+1}.svg`}));

// Fallback: if a file in assets/ cannot load, draw the same picture in the browser.
function backup(img){
  if(img.dataset.failed) return; // try only once
  img.dataset.failed='1';
  const key=(img.getAttribute('src')||'').split('/').pop().replace('.svg','');
  const p=/^p\d+$/.test(key)&&byId(key.slice(1));
  img.src=uri(p?svg(ART[p.id-1],p.name):svg(CAT_ART[key]||ART[0],CATS[key]||'AutoZone'));
}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')backup(e.target)},true);

/* ===== Storage and helpers ===== */
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('az_'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('az_'+k,JSON.stringify(v))}catch{toast('Browser storage is unavailable')}};
const $=s=>document.querySelector(s);
const app=$('#app');
const money=n=>'₹'+n.toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const byId=id=>PRODUCTS.find(p=>p.id===+id);
let cart=load('cart',[]), wish=load('wish',[]), users=load('users',{}), user=load('user',null), orders=load('orders',[]), car=load('car',null);
let filter={q:'',cat:'',brand:'',sort:'',mine:false}, lastOrder=null, next='account';
if(!users[user]) user=null;

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
// Demo-only password hashing. This is NOT real security.
const hash=s=>String([...s].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7));
const count=()=>{
  $('#cartCount').textContent=cart.reduce((n,i)=>n+i.qty,0);
  $('#wishCount').textContent=wish.length;
  $('#userLink').textContent=user?'Account':'Login';
};
function totals(){
  const sub=cart.reduce((s,i)=>s+byId(i.id).price*i.qty,0);
  const ship=!sub||sub>=2000?0:99;
  return {sub,ship,total:sub+ship};
}
const summary=()=>{const t=totals();return `<p>Subtotal: ${money(t.sub)}<br>Delivery: ${t.ship?money(t.ship):'Free'}</p><p class="price">Total: ${money(t.total)}</p><small>Prices include taxes. Free delivery from ₹2,000.</small>`};

/* ===== Reusable views ===== */
const fitText=p=>!car?'':p.fits.includes(car.model)?`<span class="ok">✓ Fits your ${esc(car.model)}</span>`:`<span class="no">✗ Does not fit your ${esc(car.model)}</span>`;
const card=p=>`<article class="card">
  <a href="#product/${p.id}"><img src="${p.img}" alt="${esc(p.name)}" width="400" height="280"></a>
  <small>${p.brand}</small><h3><a href="#product/${p.id}">${esc(p.name)}</a></h3>
  <span class="stars">★ ${p.rating}</span>${fitText(p)}<span class="price">${money(p.price)}</span>
  <div class="row"><button class="btn" data-act="add" data-id="${p.id}">Add to cart</button>
  <button class="btn alt" data-act="wish" data-id="${p.id}" aria-pressed="${wish.includes(p.id)}">${wish.includes(p.id)?'♥ Saved':'♡ Save'}</button></div></article>`;
const grid=list=>`<div class="grid">${list.map(card).join('')}</div>`;
const options=(list,sel,first)=>`<option value="">${first}</option>`+list.map(([v,t])=>`<option value="${v}" ${v===sel?'selected':''}>${t}</option>`).join('');
const same=a=>a.map(x=>[x,x]);
const vehicle=()=>`<div class="fit">
  <label>Make<select id="make">${options(same(Object.keys(VEHICLES)),car?.make,'Select make')}</select></label>
  <label>Model<select id="model">${options(same(VEHICLES[car?.make]||[]),car?.model,'Select model')}</select></label>
  <button class="btn" data-act="car">Show parts that fit</button>
  <button class="btn alt" data-act="clearcar">Clear vehicle</button></div>`;
const field=(name,label,type='text',value='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(value)}"><span class="err" data-err="${name}"></span></label>`;
const catCards=()=>`<div class="grid">${Object.entries(CATS).map(([k,v])=>`<button class="card" data-act="cat" data-id="${k}"><img src="assets/${k}.svg" alt=""><h3>${v}</h3><span>${PRODUCTS.filter(p=>p.cat===k).length} products</span></button>`).join('')}</div>`;

function filtered(){
  const q=filter.q.toLowerCase().trim();
  const list=PRODUCTS.filter(p=>(!q||`${p.name} ${p.brand} ${p.desc} ${CATS[p.cat]}`.toLowerCase().includes(q))
    &&(!filter.cat||p.cat===filter.cat)&&(!filter.brand||p.brand===filter.brand)
    &&(!filter.mine||!car||p.fits.includes(car.model)));
  const by={low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,rating:(a,b)=>b.rating-a.rating}[filter.sort];
  return by?list.sort(by):list;
}
const results=()=>{const l=filtered();return l.length?`<p>${l.length} products</p>${grid(l)}`:'<div class="box">No parts match these filters. <button class="btn" data-act="reset">Reset filters</button></div>'};
const empty=(title,text)=>`<h1>${title}</h1><div class="box"><p>${text}</p><a class="btn" href="#products">Browse parts</a></div>`;

/* ===== Pages ===== */
const PAGES={
home:()=>`<section class="hero"><h1>The right part for your car, first time</h1><p>Choose your vehicle and shop parts listed as compatible.</p>${vehicle()}</section>
  <h2>Shop by category</h2>${catCards()}<h2>Top rated</h2>${grid([...PRODUCTS].sort((a,b)=>b.rating-a.rating).slice(0,4))}`,
categories:()=>`<h1>Product categories</h1>${catCards()}`,
products:()=>`<h1>Shop all parts</h1>${vehicle()}<br><div class="filters">
  <label>Category<select data-filter="cat">${options(Object.entries(CATS),filter.cat,'All categories')}</select></label>
  <label>Brand<select data-filter="brand">${options(same([...new Set(PRODUCTS.map(p=>p.brand))].sort()),filter.brand,'All brands')}</select></label>
  <label>Sort by<select data-filter="sort">${options([['low','Price: low to high'],['high','Price: high to low'],['rating','Rating']],filter.sort,'Featured')}</select></label>
  <label>Fitment<select data-filter="mine">${options([['1','Fits my vehicle']],filter.mine?'1':'','All parts')}</select></label>
  <button class="btn alt" data-act="reset">Reset filters</button></div><div id="results">${results()}</div>`,
product:id=>{const p=byId(id);if(!p)return empty('Product not found','That part is not in our catalogue.');
  return `<p><a href="#products">Back to shop</a></p><div class="two"><img src="${p.img}" alt="${esc(p.name)}" width="600"><div>
  <h1>${esc(p.name)}</h1><p>${p.brand} · ${CATS[p.cat]} · <span class="stars">★ ${p.rating}</span></p><p>${p.desc}</p><p class="price">${money(p.price)}</p>
  <div class="row"><button class="btn" data-act="add" data-id="${p.id}">Add to cart</button><button class="btn alt" data-act="wish" data-id="${p.id}">${wish.includes(p.id)?'♥ Saved':'♡ Save'}</button></div>
  <h2>Compatibility checker</h2><p>Compatible models: ${p.fits.join(', ')}</p>${vehicle()}<p role="status">${fitText(p)||'Select your vehicle to check this part.'}</p></div></div>
  <h2>Related parts</h2>${grid(PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4))}`},
cart:()=>!cart.length?empty('Your cart is empty','Add a part to see it here.'):`<h1>Shopping cart</h1><div class="two"><div>${cart.map(i=>{const p=byId(i.id);return `<div class="line"><img src="${p.img}" alt=""><div><a href="#product/${p.id}">${esc(p.name)}</a><br>${money(p.price)} × ${i.qty} = <b>${money(p.price*i.qty)}</b><br>${fitText(p)}</div>
  <div class="row"><button class="btn alt" data-act="dec" data-id="${p.id}" aria-label="Decrease quantity">−</button><b>${i.qty}</b><button class="btn alt" data-act="inc" data-id="${p.id}" aria-label="Increase quantity">+</button><button class="btn" data-act="remove" data-id="${p.id}">Remove</button></div></div>`}).join('')}</div>
  <aside class="box">${summary()}<p><a class="btn" href="#checkout">Proceed to checkout</a></p></aside></div>`,
checkout:()=>{if(!cart.length)return PAGES.cart();const u=users[user];
  return `<h1>Checkout</h1><div class="two"><form id="checkout" novalidate>${field('name','Full name','text',u?.name)}${field('email','Email','email',user)}${field('phone','Mobile number (10 digits)','tel')}${field('address','Address')}${field('city','City')}${field('pin','PIN code','text')}
  <label>Payment method<select name="pay" id="pay"><option value="card">Card (simulated)</option><option value="upi">UPI (simulated)</option><option value="cod">Cash on delivery</option></select></label>
  <div id="cardBox"><p>Test values only: 4111 1111 1111 1111, 12/30, 123. Never enter a real card.</p>${field('card','Card number')}${field('expiry','Expiry (MM/YY)')}${field('cvv','CVV','password')}</div>
  <div id="upiBox" hidden>${field('upi','Test UPI ID (e.g. demo@upi)')}</div><button class="btn">Place order</button></form><aside class="box">${summary()}</aside></div>`},
confirm:()=>!lastOrder?PAGES.account():`<h1>Order confirmed</h1><div class="box"><p class="ok">Order ${lastOrder.id} has been placed (${lastOrder.pay}).</p><p>Total: ${money(lastOrder.total)}<br>Deliver to: ${esc(lastOrder.ship)}</p><a class="btn" href="${user?'#account':'#products'}">${user?'View order history':'Continue shopping'}</a></div>`,
login:()=>user?PAGES.account():`<h1>Login or register</h1><p>Demo accounts are stored only in this browser. Use a made-up password.</p><div class="two">
  <form id="login" class="box" novalidate><h2>Login</h2>${field('email','Email','email')}${field('password','Password','password')}<button class="btn">Login</button></form>
  <form id="register" class="box" novalidate><h2>Register</h2>${field('name','Full name')}${field('email','Email','email')}${field('password','Password (6+ characters)','password')}<button class="btn">Create account</button></form></div>`,
account:()=>{if(!user){next='account';return PAGES.login()}const mine=orders.filter(o=>o.user===user);
  return `<h1>Hello, ${esc(users[user].name)}</h1><p>${esc(user)}<br>Vehicle: ${car?esc(car.make+' '+car.model):'not selected'}</p><div class="row"><a class="btn alt" href="#wishlist">My wishlist</a><button class="btn" data-act="logout">Logout</button></div><h2>Order history</h2>
  ${mine.length?mine.map(o=>`<div class="box"><b>${o.id}</b> · ${o.date} · ${money(o.total)} · ${o.pay}<ul>${o.items.map(i=>`<li>${esc(byId(i.id)?.name)} × ${i.qty}</li>`).join('')}</ul></div>`).join(''):'<p>No orders yet. <a href="#products">Shop parts</a></p>'}`},
wishlist:()=>wish.length?`<h1>Your wishlist</h1>${grid(wish.map(byId))}`:empty('Your wishlist is empty','Use Save on any product to keep it here.'),
about:()=>`<h1>About AutoZone</h1><div class="two"><div><p>AutoZone is a demonstration auto parts store built to make one job easier: finding a part that suits your car.</p><p>Pick a make and model once, and the shop marks every part as fitting or not fitting.</p></div><div class="box"><h2>Before you fit a part</h2><p>The fitment data here is sample data. On any real purchase, confirm the part number, variant and year with your owner manual or a mechanic.</p></div></div>`,
contact:()=>`<h1>Contact us</h1><div class="two"><form id="contact" class="box" novalidate>${field('name','Your name')}${field('email','Email','email')}${field('message','Message')}<button class="btn">Send message</button></form>
  <div><h2>Parts desk</h2><p>Email: support@autozone.example<br>Hours: Monday to Saturday, 9 am to 6 pm</p><p>This is a demo: messages are saved in your browser and are not sent.</p></div></div>`
};

/* ===== Router ===== */
function render(keepScroll){
  let [page,id]=location.hash.slice(1).split('/');
  if(!PAGES[page]) page='home';
  app.innerHTML=PAGES[page](id);
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page));
  $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
  count(); if(keepScroll!==true) scrollTo(0,0);
}
const go=page=>location.hash===`#${page}`?render():location.hash=page;

/* ===== Button actions ===== */
const ACTIONS={
  add(id){const i=cart.find(x=>x.id===id);i?i.qty=Math.min(i.qty+1,10):cart.push({id,qty:1});toast(`${byId(id).name}: in cart`)},
  inc(id){ACTIONS.add(id)},
  dec(id){const i=cart.find(x=>x.id===id);if(i.qty>1)i.qty--;else ACTIONS.remove(id)},
  remove(id){cart=cart.filter(x=>x.id!==id);toast('Removed from cart')},
  wish(id){const had=wish.includes(id);wish=had?wish.filter(x=>x!==id):[...wish,id];toast(had?'Removed from wishlist':'Saved to wishlist')},
  cat(key){filter={q:'',cat:key,brand:'',sort:'',mine:false};$('#search').value='';go('products')},
  reset(){filter={q:'',cat:'',brand:'',sort:'',mine:false};$('#search').value=''},
  car(){const make=$('#make').value,model=$('#model').value;
    if(!make||!model)return toast('Select both make and model');
    car={make,model};save('car',car);filter.mine=true;
    if(!location.hash.startsWith('#product/'))go('products')},
  clearcar(){car=null;filter.mine=false;save('car',car)},
  logout(){user=null;save('user',user);toast('Logged out');go('home')}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const {act,id}=b.dataset;
  ACTIONS[act](act==='cat'?id:+id);
  save('cart',cart);save('wish',wish);
  if(act==='cat'||act==='logout')return;
  render(true);
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='make') $('#model').innerHTML=options(same(VEHICLES[t.value]||[]),'','Select model');
  if(t.id==='pay'){$('#cardBox').hidden=t.value!=='card';$('#upiBox').hidden=t.value!=='upi'}
  if(t.dataset.filter){filter[t.dataset.filter]=t.dataset.filter==='mine'?!!t.value:t.value;
    if(filter.mine&&!car)toast('Select your vehicle above first');
    $('#results').innerHTML=results()}
});
$('#search').addEventListener('input',e=>{filter.q=e.target.value;if($('#results'))$('#results').innerHTML=results()});
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();filter={q:$('#search').value,cat:'',brand:'',sort:'',mine:false};go('products')});
$('#menu').addEventListener('click',()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open')));
$('#nav').addEventListener('click',()=>$('#nav').classList.remove('open'));

/* ===== Forms and validation ===== */
const RULES={
  name:[v=>v.length>=2,'Enter your name'],
  email:[v=>/^\S+@\S+\.\S+$/.test(v),'Enter a valid email'],
  password:[v=>v.length>=6,'Use at least 6 characters'],
  message:[v=>v.length>=10,'Write at least 10 characters'],
  phone:[v=>/^[6-9]\d{9}$/.test(v),'Enter a 10-digit mobile number'],
  address:[v=>v.length>=8,'Enter your full address'],
  city:[v=>v.length>=2,'Enter your city'],
  pin:[v=>/^[1-9]\d{5}$/.test(v),'Enter a 6-digit PIN code'],
  card:[v=>/^\d{16}$/.test(v.replace(/\s/g,'')),'Enter 16 digits'],
  expiry:[v=>{const m=v.match(/^(0[1-9]|1[0-2])\/(\d\d)$/);return !!m&&new Date(2000+ +m[2],+m[1])>new Date()},'Enter a future date as MM/YY'],
  cvv:[v=>/^\d{3}$/.test(v),'Enter 3 digits'],
  upi:[v=>/^[\w.-]+@\w+$/.test(v),'Enter an ID like demo@upi']
};
document.addEventListener('submit',e=>{
  const form=e.target;if(form.id==='searchForm')return;
  e.preventDefault();
  const data={};let ok=true;
  form.querySelectorAll('input').forEach(el=>{
    if(el.closest('[hidden]'))return;
    const v=data[el.name]=el.value.trim(), [test,msg]=RULES[el.name], good=test(v);
    form.querySelector(`[data-err="${el.name}"]`).textContent=good?'':msg;
    el.setAttribute('aria-invalid',!good);if(!good)ok=false;
  });
  if(!ok)return toast('Check the highlighted fields');
  const email=(data.email||'').toLowerCase();
  if(form.id==='register'){
    if(Object.hasOwn(users,email))return toast('That email is already registered');
    users[email]={name:data.name,pass:hash(data.password)};save('users',users);
  }
  if(form.id==='login'&&(!Object.hasOwn(users,email)||users[email].pass!==hash(data.password)))return toast('Email or password is incorrect');
  if(form.id==='login'||form.id==='register'){user=email;save('user',user);toast('Logged in');const to=next;next='account';return go(to)}
  if(form.id==='contact'){save('messages',[...load('messages',[]),data]);form.reset();return toast('Message saved (demo)')}
  // Checkout: simulated payment. Card details are never stored.
  const button=form.querySelector('button'),pay={card:'Card',upi:'UPI',cod:'Cash on delivery'}[$('#pay').value];
  button.disabled=true;button.textContent='Processing…';
  setTimeout(()=>{
    if(!form.isConnected||!cart.length)return; // user left the page: cancel
    lastOrder={id:'AZ'+Date.now().toString().slice(-8),user,date:new Date().toLocaleDateString('en-IN'),items:cart,total:totals().total,pay,ship:`${data.name}, ${data.address}, ${data.city} ${data.pin}`};
    orders.unshift(lastOrder);save('orders',orders);cart=[];save('cart',cart);go('confirm');
  },1200);
});

// Drop stale or invalid saved items, then start
cart=cart.filter(i=>byId(i.id)&&i.qty>0);wish=wish.filter(byId);
addEventListener('hashchange',render);
render();