console.log("LUMINA loading... Bismillah");

const products=[
{name:"Rolex Datejust Gold",brand:"Rolex",price:2850000,old:3200000,rating:4.9,stock:3,img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",desc:"Classic gold Datejust. Automatic, 36mm, fluted bezel. Perfect for wedding, owambe, office.",specs:"36mm • Automatic • Gold • 100m water"},
{name:"Rolex Submariner Black",brand:"Rolex",price:3400000,old:0,rating:5.0,stock:2,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600",desc:"Diver legend. Ceramic bezel, oyster bracelet. If you wear this, people go notice.",specs:"41mm • Automatic • Steel • 300m"},
{name:"Patek Philippe Nautilus",brand:"Patek",price:12500000,old:14000000,rating:5.0,stock:1,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",desc:"The holy grail. Ultra rare, waitlist for years. We get 1 piece.",specs:"40mm • Automatic • Steel • Iconic"},
{name:"Patek Calatrava White",brand:"Patek",price:9800000,old:0,rating:4.8,stock:2,img:"https://images.unsplash.com/photo-1526045431048-f857369baa09?w=600",desc:"Elegant dress watch. Clean dial, hand-finished. For gentlemen.",specs:"39mm • Manual • White Gold • Leather"},
{name:"Cartier Tank Must",brand:"Cartier",price:4100000,old:4500000,rating:4.9,stock:4,img:"https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600",desc:"Timeless rectangular. Since 1917, still fresh.",specs:"33mm • Quartz • Steel • Leather"},
{name:"Cartier Santos Gold",brand:"Cartier",price:5600000,old:0,rating:4.7,stock:2,img:"https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600",desc:"Iconic screws, gold + steel. Bold but classy.",specs:"39mm • Automatic • Gold/Steel"},
{name:"Rolex Daytona Chrono",brand:"Rolex",price:8900000,old:9500000,rating:5.0,stock:1,img:"https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600",desc:"Racing chronograph. Collectors dey fight for am.",specs:"40mm • Chrono • Steel • Ceramic"},
{name:"Cartier Panthere",brand:"Cartier",price:7200000,old:0,rating:4.8,stock:3,img:"https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600",desc:"Bold, elegant, statement. For queens.",specs:"37mm • Quartz • Gold"},
{name:"Audemars Royal Oak",brand:"Audemars",price:11500000,old:0,rating:4.9,stock:1,img:"https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600",desc:"Octagonal bezel, integrated bracelet. King of luxury sports.",specs:"41mm • Automatic • Steel"},
{name:"Omega Speedmaster",brand:"Omega",price:4800000,old:5200000,rating:4.8,stock:5,img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",desc:"Moon watch. NASA wear am go moon. You fit wear am go Lekki.",specs:"42mm • Chrono • Steel • Moon"},
{name:"Rolex GMT Master II",brand:"Rolex",price:6700000,old:0,rating:4.9,stock:2,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600",desc:"Two timezones. For people wey dey travel Lagos to London.",specs:"40mm • GMT • Steel • Pepsi"},
{name:"Cartier Ballon Bleu",brand:"Cartier",price:5300000,old:5800000,rating:4.7,stock:3,img:"https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600",desc:"Round, soft, blue crown. Very feminine, very classy.",specs:"36mm • Automatic • Steel"},
];

let filter='All', cart=JSON.parse(localStorage.getItem('lumina_cart')||'[]'), wishlist=JSON.parse(localStorage.getItem('lumina_wish')||'[]'), discount=0, currentProduct=null, user=localStorage.getItem('lumina_user')||'';
let rates={NGN:1,USD:0.00065,GBP:0.00052}, symbols={NGN:'₦',USD:'$',GBP:'£'};

function format(n){ const cur=document.getElementById('currency').value; return symbols[cur]+Math.round(n*rates[cur]).toLocaleString(); }
function scrollToShop(){ document.getElementById('shop').scrollIntoView({behavior:'smooth'}); }
function toggleTheme(){ document.body.classList.toggle('light'); localStorage.setItem('lumina_theme',document.body.classList.contains('light')); }
if(localStorage.getItem('lumina_theme')==='true') document.body.classList.add('light');
function changeHero(i){ const p=products[i]; document.getElementById('hero-img').src=p.img; document.getElementById('hero-name').textContent=p.name; document.getElementById('hero-price').textContent=format(p.price); }
function setFilter(f,btn){ filter=f; document.querySelectorAll('.controls button').forEach(b=>b.classList.remove('active')); if(btn) btn.classList.add('active'); render(); }
function resetFilters(){ filter='All'; document.getElementById('search').value=''; document.getElementById('sort').value='featured'; document.getElementById('price-filter').value='all'; render(); }

function render(){
  let list=[...products];
  if(filter!=='All') list=list.filter(p=>p.brand===filter);
  let q=document.getElementById('search').value.toLowerCase(); if(q) list=list.filter(p=>p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
  let pf=document.getElementById('price-filter').value; if(pf==='under5') list=list.filter(p=>p.price<5000000); if(pf==='5to10') list=list.filter(p=>p.price>=5000000&&p.price<=10000000); if(pf==='above10') list=list.filter(p=>p.price>10000000);
  let s=document.getElementById('sort').value; if(s==='low') list.sort((a,b)=>a.price-b.price); if(s==='high') list.sort((a,b)=>b.price-a.price); if(s==='name') list.sort((a,b)=>a.name.localeCompare(b.name)); if(s==='rating') list.sort((a,b)=>b.rating-a.rating);
  document.getElementById('result-count').textContent=`(${list.length} found)`;
  document.getElementById('empty').style.display=list.length?'none':'block';
  document.getElementById('grid').innerHTML=list.map(p=>`
  <div class="card" onclick="openProduct('${p.name}')">
    <div style="position:relative"><span class="badge">${p.old?'SALE -'+Math.round((1-p.price/p.old)*100)+'%':p.rating>=4.9?'⭐ TOP RATED':'NEW'}</span><img src="${p.img}"></div>
    <div class="card-body"><h3>${p.name}</h3><p>${p.desc.substring(0,70)}...</p><p>⭐ ${p.rating} • ${p.stock} left • ${p.brand}</p><div><span class="price">${format(p.price)}</span>${p.old?`<span class="old">${format(p.old)}</span>`:''}</div>
    <div class="card-actions"><button onclick="event.stopPropagation();addToCart('${p.name}')">+ Add to Cart</button><button onclick="event.stopPropagation();toggleWish('${p.name}')">❤️</button></div></div>
  </div>`).join('');
  document.getElementById('stat-total').textContent=products.length+'+';
  document.getElementById('footer-stats').textContent=`${products.length} watches • ${cart.length} in cart • ${wishlist.length} in wishlist • Last updated ${new Date().toLocaleDateString()}`;
  updateCartUI();
}

function addToCart(name){ cart.push(name); localStorage.setItem('lumina_cart',JSON.stringify(cart)); updateCartUI(); alert(name+' added! MashaAllah, good taste.'); }
function toggleWish(name){ if(wishlist.includes(name)){ wishlist=wishlist.filter(n=>n!==name); } else { wishlist.push(name); alert('Added to wishlist ❤️'); } localStorage.setItem('lumina_wish',JSON.stringify(wishlist)); updateCartUI(); }
function updateCartUI(){
  document.getElementById('count').textContent=cart.length; document.getElementById('count2').textContent=cart.length; document.getElementById('wish-count').textContent=wishlist.length;
  let sub=cart.reduce((s,n)=>s+(products.find(p=>p.name===n)?.price||0),0);
  let disc=sub*discount; let area=document.getElementById('delivery-area')?.value||'Lagos'; let del=area==='Lagos'?0:area==='Abuja'?15000:25000; if(!cart.length) del=0;
  document.getElementById('subtotal').textContent=format(sub); document.getElementById('discount').textContent='-'+format(disc); document.getElementById('delivery').textContent=format(del); document.getElementById('total').textContent=format(sub-disc+del); document.getElementById('totalMini').textContent=format(sub-disc+del);
  document.getElementById('cartItems').innerHTML=cart.length?cart.map((n,i)=>{let p=products.find(x=>x.name===n);return `<div class="item"><span>${n}</span><span>${format(p.price)} <b onclick="removeItem(${i})" style="color:red;cursor:pointer"> x</b></span></div>`}).join(''):'<p>Cart empty. Add watch first.</p>';
  document.getElementById('wishItems').innerHTML=wishlist.length?wishlist.map(n=>`<div class="item"><span>${n}</span><button onclick="addToCart('${n}')">Add to Cart</button></div>`).join(''):'<p>No wishlist yet.</p>';
}
function removeItem(i){ cart.splice(i,1); localStorage.setItem('lumina_cart',JSON.stringify(cart)); updateCartUI(); }
function clearCart(){ if(confirm('Clear all?')){ cart=[]; discount=0; localStorage.setItem('lumina_cart','[]'); updateCartUI(); } }
function applyCoupon(){ let code=document.getElementById('coupon').value.trim().toUpperCase(); if(code==='LUMINA10'){ discount=0.10; document.getElementById('coupon-msg').textContent='✅ 10% applied!'; } else if(code==='HAFIZ20'){ discount=0.20; document.getElementById('coupon-msg').textContent='✅ 20% VIP applied!'; } else { discount=0; document.getElementById('coupon-msg').textContent='❌ Invalid code. Try LUMINA10'; } updateCartUI(); }
function openCart(){ document.getElementById('cart-modal').classList.add('open'); updateCartUI(); }
function closeCart(){ document.getElementById('cart-modal').classList.remove('open'); }
function openWishlist(){ document.getElementById('wish-modal').classList.add('open'); updateCartUI(); }
function closeWishlist(){ document.getElementById('wish-modal').classList.remove('open'); }
function openLogin(){ document.getElementById('login-modal').classList.add('open'); }
function closeLogin(){ document.getElementById('login-modal').classList.remove('open'); }
function doLogin(){ let n=document.getElementById('login-name').value.trim(); if(!n) return alert('Put name na!'); localStorage.setItem('lumina_user',n); alert('Welcome '+n+'! Account created.'); closeLogin(); }
function openProduct(name){ currentProduct=products.find(p=>p.name===name); document.getElementById('p-img').src=currentProduct.img; document.getElementById('p-name').textContent=currentProduct.name; document.getElementById('p-desc').textContent=currentProduct.desc; document.getElementById('p-specs').textContent=currentProduct.specs+' • Stock: '+currentProduct.stock; document.getElementById('p-price').textContent=format(currentProduct.price); document.getElementById('p-rating').textContent='⭐ '+currentProduct.rating+' (124 reviews)'; document.getElementById('product-modal').classList.add('open'); }
function closeProduct(){ document.getElementById('product-modal').classList.remove('open'); }
function addCurrentToCart(){ if(currentProduct) addToCart(currentProduct.name); closeProduct(); }
function addCurrentToWishlist(){ if(currentProduct) toggleWish(currentProduct.name); }
function openCompare(){ let s1=document.getElementById('cmp1'), s2=document.getElementById('cmp2'); s1.innerHTML=products.map(p=>`<option>${p.name}</option>`).join(''); s2.innerHTML=products.map(p=>`<option>${p.name}</option>`).join(''); s2.selectedIndex=1; document.getElementById('compare-modal').classList.add('open'); }
function closeCompare(){ document.getElementById('compare-modal').classList.remove('open'); }
function doCompare(){ let a=products.find(p=>p.name===document.getElementById('cmp1').value); let b=products.find(p=>p.name===document.getElementById('cmp2').value); document.getElementById('compare-result').innerHTML=`<table style="width:100%;border-collapse:collapse"><tr><td></td><td><strong>${a.name}</strong></td><td><strong>${b.name}</strong></td></tr><tr><td>Price</td><td>${format(a.price)}</td><td>${format(b.price)}</td></tr><tr><td>Rating</td><td>⭐${a.rating}</td><td>⭐${b.rating}</td></tr><tr><td>Specs</td><td>${a.specs}</td><td>${b.specs}</td></tr><tr><td>Winner</td><td colspan="2" style="text-align:center;color:#d4af37;font-weight:800">${a.price<b.price?a.name+' is cheaper':b.name+' is cheaper'} • ${a.rating>=b.rating?a.name+' higher rated':b.name+' higher rated'}</td></tr></table>`; }
function checkout(){ if(!cart.length) return alert('Cart empty!'); let msg=`Hello LUMINA! I want to order:\n\n`+cart.map(n=>`- ${n} - ${format(products.find(p=>p.name===n).price)}`).join('\n')+`\n\nTotal: ${document.getElementById('total').textContent}\nDelivery: ${document.getElementById('delivery-area').value}\nName: ${user||'Customer'}`; window.open('https://wa.me/2348110875054?text='+encodeURIComponent(msg),'_blank'); }
document.getElementById('delivery-area')?.addEventListener('change',updateCartUI);
document.getElementById('review-form').addEventListener('submit',(e)=>{ e.preventDefault(); let n=document.getElementById('review-name').value; let t=document.getElementById('review-text').value; let div=document.createElement('div'); div.className='review'; div.innerHTML=`<p>"${t}"</p><strong>— ${n} ⭐⭐⭐⭐⭐</strong>`; document.getElementById('user-reviews').appendChild(div); e.target.reset(); alert('Review posted! JazakAllah Khair'); });
document.getElementById('news-form').addEventListener('submit',(e)=>{ e.preventDefault(); document.getElementById('news-msg').textContent='✅ Code sent! Check your email. Use LUMINA10'; e.target.reset(); });
// track views - just for fun
let views=parseInt(localStorage.getItem('lumina_views')||'0')+1; localStorage.setItem('lumina_views',views); console.log('Views:',views);
render();