// Glossary - Cart & UI logic (localStorage based)
(function(){
  const KEY='glossary_cart_v1';
  const get=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
  const save=(c)=>{localStorage.setItem(KEY,JSON.stringify(c));updateCount();};

  window.Cart={
    items:get,
    count(){return get().reduce((s,i)=>s+i.qty,0);},
    total(){return get().reduce((s,i)=>s+i.qty*i.price,0);},
    add(id,qty=1){
      const p=(window.PRODUCTS||[]).find(x=>x.id===id);if(!p)return;
      const c=get();const ex=c.find(i=>i.id===id);
      if(ex)ex.qty+=qty;else c.push({id:p.id,name:p.name,price:p.price,img:p.img,qty});
      save(c);toast('Added to cart: '+p.name);
    },
    update(id,qty){
      let c=get();const i=c.find(x=>x.id===id);if(!i)return;
      i.qty=Math.max(1,parseInt(qty)||1);save(c);
    },
    remove(id){save(get().filter(i=>i.id!==id));},
    clear(){save([]);}
  };

  function updateCount(){
    document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=Cart.count());
  }

  function toast(msg){
    let t=document.querySelector('.toast');
    if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
    t.innerHTML='<i class="fa-solid fa-circle-check"></i><span></span>';
    t.querySelector('span').textContent=msg;
    t.classList.add('show');clearTimeout(window._tt);
    window._tt=setTimeout(()=>t.classList.remove('show'),2200);
  }
  window.toast=toast;

  // ===== Render helpers =====
  window.renderStars=function(r){
    const full=Math.floor(r),half=r%1>=0.5;let s='';
    for(let i=0;i<full;i++)s+='<i class="fa-solid fa-star"></i>';
    if(half)s+='<i class="fa-solid fa-star-half-stroke"></i>';
    for(let i=full+(half?1:0);i<5;i++)s+='<i class="fa-regular fa-star"></i>';
    return s+`<span>(${r.toFixed(1)})</span>`;
  };

  window.productCard=function(p){
    return `<div class="product">
      <div class="ph"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a></div>
      <div class="cat-tag">${p.cat}</div>
      <h4><a href="product.html?id=${p.id}">${p.name}</a></h4>
      <div class="price">₹${p.price} <small style="color:var(--muted);font-weight:500;text-decoration:line-through;font-size:12px">₹${p.old}</small></div>
      <div class="stars">${renderStars(p.rating)}</div>
      <button class="add-btn" onclick="Cart.add('${p.id}')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
    </div>`;
  };

  // Init
  document.addEventListener('DOMContentLoaded',()=>{
    updateCount();
    // mobile menu
    const t=document.querySelector('.menu-toggle');
    if(t)t.addEventListener('click',()=>document.querySelector('.nav-links').classList.toggle('open'));
    // newsletter forms (any)
    document.querySelectorAll('form.subscribe-form').forEach(f=>{
      f.addEventListener('submit',e=>{e.preventDefault();toast('Subscribed! Welcome to Glossary 🌿');f.reset();});
    });
  });
})();
