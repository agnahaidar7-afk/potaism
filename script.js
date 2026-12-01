const products = [
  {id:"mexican",name:"Mexican Fiesta",category:"potato",price:52000,description:"Kentang gurih, salsa segar, jagung, keju, dan seasoning pedas.",image:"https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=85"},
  {id:"nashville",name:"Nashville Chick",category:"potato",price:58000,description:"Potato bowl hangat dengan ayam Nashville dan saus creamy.",image:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85"},
  {id:"philly",name:"Big Philly",category:"potato",price:62000,description:"Kentang, daging sapi, paprika, bawang, dan keju leleh.",image:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=85"},
  {id:"loaded",name:"Loaded Potato",category:"potato",price:60000,description:"Kentang panggang dengan sour cream, keju, dan smoke beef.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85"},
  {id:"cheesy",name:"Cheesy Potato",category:"potato",price:48000,description:"Kentang lembut dengan saus keju istimewa Potaism.",image:"https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=700&q=85"},
  {id:"fries",name:"French Fries",category:"snacks",price:28000,description:"Kentang goreng renyah dengan bumbu dan saus pilihan.",image:"https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=700&q=85"},
  {id:"wedges",name:"Potato Wedges",category:"snacks",price:32000,description:"Wedges tebal, renyah di luar, lembut di dalam.",image:"https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=700&q=85"},
  {id:"croquettes",name:"Potato Croquettes",category:"snacks",price:36000,description:"Croquette kentang krispi berisi keju dan herb aromatik.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85"},
  {id:"hashbrown",name:"Hash Browns",category:"snacks",price:30000,description:"Hash brown golden, gurih, dan sempurna untuk sarapan.",image:"https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=85"},
  {id:"gratin",name:"Beef & Potato Gratin",category:"potato",price:68000,description:"Lapisan kentang dan daging sapi dalam saus béchamel.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"},
  {id:"stew",name:"Beef Stew",category:"potato",price:65000,description:"Semur daging lembut dengan kentang dan sayuran.",image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=85"},
  {id:"bitterballen",name:"Bitterballen",category:"snacks",price:38000,description:"Gorengan khas Belanda berisi ragout sapi dan kentang.",image:"https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=700&q=85"},
  {id:"bangers",name:"Bangers and Mash",category:"potato",price:72000,description:"Sosis panggang dengan mashed potato dan onion gravy.",image:"https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=700&q=85"},
  {id:"mojito",name:"Virgin Mojito",category:"drinks",price:32000,description:"Mint segar, jeruk nipis, dan soda yang menyegarkan.",image:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=700&q=85"},
  {id:"shirley",name:"Shirley Temple",category:"drinks",price:30000,description:"Minuman merah ceria dengan cherry dan soda jeruk.",image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85"},
  {id:"margarita",name:"Classic Margarita",category:"drinks",price:38000,description:"Perpaduan citrus segar dengan sentuhan garam lembut.",image:"https://images.unsplash.com/photo-1556855810-ac404aa91e98?auto=format&fit=crop&w=700&q=85"},
  {id:"pinacolada",name:"Piña Colada",category:"drinks",price:39000,description:"Nanas dan kelapa tropis dalam satu sajian menyegarkan.",image:"https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=700&q=85"},
  {id:"oldfashioned",name:"Old Fashioned",category:"drinks",price:42000,description:"Mocktail klasik dengan citrus, rempah, dan soda.",image:"https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=700&q=85"},
  {id:"passion",name:"Passion Fruit Spritz",category:"drinks",price:36000,description:"Markisa segar, soda, dan aroma buah tropis.",image:"https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=700&q=85"},
  {id:"whiskey",name:"Whiskey Sour",category:"drinks",price:40000,description:"Mocktail asam-manis dengan citrus dan foam lembut.",image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=85"},
  {id:"paloma",name:"Paloma",category:"drinks",price:37000,description:"Grapefruit segar dipadu soda dan sentuhan jeruk nipis.",image:"https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=700&q=85"},
  {id:"latte",name:"Coffee Latte",category:"drinks",price:34000,description:"Espresso balanced dengan susu lembut dan foam creamy.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"},
  {id:"caramel",name:"Caramel Macchiato",category:"drinks",price:38000,description:"Latte espresso dengan caramel manis dan aroma vanilla.",image:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85"}
];

const formatRupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
let cart = JSON.parse(localStorage.getItem("potaism-cart") || "[]");

const pageMap = {
  home:"home-page",about:"about-page",menu:"menu-page",catering:"catering-page",promo:"promo-page",contact:"contact-page"
};

function showPage(name) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(pageMap[name] || "home-page").classList.add("active");
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active",link.dataset.page === name));
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
  document.querySelectorAll(".page.active .reveal-on-view").forEach(el => el.classList.add("visible"));
}

document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click",()=>showPage(button.dataset.page)));

const navbar=document.getElementById("navbar");
window.addEventListener("scroll",()=>navbar.classList.toggle("scrolled",window.scrollY>30));
document.getElementById("menuToggle").addEventListener("click",()=>{
  const open=document.getElementById("navLinks").classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",open);
});

const productGrid=document.getElementById("productGrid");
function renderProducts(category="all") {
  const shown=category==="all"?products:products.filter(p=>p.category===category);
  productGrid.innerHTML=shown.map(product=>`
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-badge">${product.category==="drinks"?"Fresh Drink":product.category==="snacks"?"Snack":"Signature"}</span></div>
      <div class="product-info"><h3>${product.name}</h3><p>${product.description}</p><div class="product-bottom"><strong class="product-price">${formatRupiah(product.price)}</strong><button class="add-button" data-add="${product.id}" aria-label="Tambah ${product.name} ke keranjang">+</button></div></div>
    </article>`).join("");
  document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>addToCart(button.dataset.add)));
}
renderProducts();

document.querySelectorAll("#categoryTabs button").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("#categoryTabs button").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");renderProducts(button.dataset.category);
}));

const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("cartOverlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("open");document.body.style.overflow="hidden";}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");document.body.style.overflow="";}
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);

function saveCart(){localStorage.setItem("potaism-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){
  const item=cart.find(i=>i.id===id);
  if(item)item.qty++;else cart.push({id,qty:1});
  saveCart();
  const cartButton=document.getElementById("cartButton");cartButton.classList.remove("bump");void cartButton.offsetWidth;cartButton.classList.add("bump");
  const toast=document.getElementById("toast");toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);
}
function renderCart(){
  const cartItems=document.getElementById("cartItems");
  const count=cart.reduce((sum,i)=>sum+i.qty,0);
  document.getElementById("cartCount").textContent=count;
  if(!cart.length){cartItems.innerHTML='<div class="empty-cart"><strong>Keranjang masih kosong</strong><p>Tambahkan hidangan favoritmu.</p></div>';}
  else cartItems.innerHTML=cart.map(item=>{
    const p=products.find(product=>product.id===item.id);
    return `<article class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><span class="cart-item-price">${formatRupiah(p.price)}</span><div class="qty-control"><button data-minus="${p.id}" aria-label="Kurangi">−</button><span>${item.qty}</span><button data-plus="${p.id}" aria-label="Tambah">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Hapus ${p.name}">×</button></article>`;
  }).join("");
  document.querySelectorAll("[data-plus]").forEach(b=>b.addEventListener("click",()=>changeQty(b.dataset.plus,1)));
  document.querySelectorAll("[data-minus]").forEach(b=>b.addEventListener("click",()=>changeQty(b.dataset.minus,-1)));
  document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(b.dataset.remove)));
  const subtotal=cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id).price*item.qty),0);
  document.getElementById("cartSubtotal").textContent=formatRupiah(subtotal);
}
function changeQty(id,delta){
  const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);saveCart();
}
function removeItem(id){cart=cart.filter(i=>i.id!==id);saveCart();}
renderCart();

document.querySelector(".promo-buy").addEventListener("click",()=>{addToCart("loaded");openCart();});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){openCart();return;}
  const lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `• ${p.name} x${i.qty} — ${formatRupiah(p.price*i.qty)}`});
  const subtotal=cart.reduce((sum,i)=>sum+(products.find(p=>p.id===i.id).price*i.qty),0);
  const message=`Halo Potaism! Saya ingin memesan:\n\n${lines.join("\n")}\n\nSubtotal: ${formatRupiah(subtotal)}`;
  window.open(`https://wa.me/6281912351840?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

document.getElementById("cateringWhatsApp").href="https://wa.me/6281912351840?text="+encodeURIComponent("Halo Potaism! Saya tertarik memesan layanan catering.");

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible");}),{threshold:.15});
document.querySelectorAll(".reveal-on-view").forEach(el=>observer.observe(el));

let reviewIndex=0;
const reviews=document.querySelectorAll(".review-card");
const reviewDots=document.querySelectorAll("#reviewDots button");
function showReview(index){
  reviews.forEach((review,i)=>review.classList.toggle("active",i===index));
  reviewDots.forEach((dot,i)=>dot.classList.toggle("active",i===index));
}
reviewDots.forEach((dot,index)=>dot.addEventListener("click",()=>{reviewIndex=index;showReview(reviewIndex);}));
setInterval(()=>{reviewIndex=(reviewIndex+1)%reviews.length;showReview(reviewIndex);},4500);

window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("hidden"),850));
