// Glossary - Shared header & footer (injected into every page)
(function(){
  const path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const link=(href,label)=>`<a href="${href}"${path===href?' class="active"':''}>${label}</a>`;

  const header=`
  <div class="topbar"><div class="container topbar-inner">
    <a href="index.html" class="logo"><span class="logo-mark"><i class="fa-solid fa-leaf"></i></span> Glossary</a>
    <form class="search" onsubmit="event.preventDefault();location.href='shop.html'">
      <select><option>All Category</option><option>Fruits</option><option>Vegetables</option><option>Meat</option><option>Dairy</option><option>Snacks</option><option>Beverages</option></select>
      <input type="text" placeholder="Search Product Here...">
      <button type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
    </form>
    <div class="top-help">Need Help? <b>+91 98765-43210</b></div>
    <div class="top-icons">
      <a href="about.html" title="Account"><i class="fa-regular fa-user"></i></a>
      <a href="shop.html" title="Wishlist"><i class="fa-regular fa-heart"></i></a>
      <a href="cart.html" title="Cart"><i class="fa-solid fa-bag-shopping"></i><span class="cart-count" data-cart-count>0</span></a>
    </div>
  </div></div>
  <nav class="nav"><div class="container nav-inner">
    <a href="shop.html" class="browse-btn"><i class="fa-solid fa-bars"></i> Browse All Category <i class="fa-solid fa-chevron-down" style="font-size:11px"></i></a>
    <button class="menu-toggle" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
    <div class="nav-links">
      ${link('index.html','Home')}
      ${link('shop.html','Fresh Fruits')}
      ${link('shop.html','Vegetables')}
      ${link('shop.html','Meat')}
      ${link('shop.html','Dairy')}
      ${link('shop.html','Snacks')}
      ${link('about.html','About')}
      ${link('contact.html','Contact')}
    </div>
  </div></nav>`;

  const footer=`
  <footer><div class="container">
    <div class="foot-grid">
      <div class="foot-about">
        <a href="index.html" class="logo" style="color:#fff"><span class="logo-mark"><i class="fa-solid fa-leaf"></i></span> Glossary</a>
        <p>Glossary is India's trusted online destination for fresh organic groceries, farm-direct produce, premium meats, dairy, and daily essentials — delivered to your doorstep.</p>
        <div class="socials">
          <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div>
        <h5>Shop</h5>
        <ul>
          <li><a href="shop.html">Fresh Fruits</a></li>
          <li><a href="shop.html">Vegetables</a></li>
          <li><a href="shop.html">Meat &amp; Fish</a></li>
          <li><a href="shop.html">Dairy Products</a></li>
          <li><a href="shop.html">Snacks &amp; Cookies</a></li>
          <li><a href="shop.html">Beverages</a></li>
        </ul>
      </div>
      <div>
        <h5>Company</h5>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="shop.html">All Products</a></li>
          <li><a href="cart.html">My Cart</a></li>
          <li><a href="checkout.html">Checkout</a></li>
        </ul>
      </div>
      <div>
        <h5>Get In Touch</h5>
        <div class="contact-li"><i class="fa-solid fa-location-dot"></i><span>123 Green Avenue, Bandra West,<br>Mumbai, Maharashtra 400050</span></div>
        <div class="contact-li"><i class="fa-solid fa-phone"></i><span>+91 98765-43210</span></div>
        <div class="contact-li"><i class="fa-solid fa-envelope"></i><span>support@glossary.in</span></div>
        <div class="contact-li"><i class="fa-solid fa-clock"></i><span>Mon-Sun: 7:00 AM – 10:00 PM</span></div>
      </div>
    </div>
    <div class="foot-bottom">© ${new Date().getFullYear()} Glossary. All rights reserved. &nbsp;|&nbsp; Designed &amp; Developed by <b>Besto Solutions</b></div>
  </div></footer>`;

  // Inject
  const h=document.getElementById('site-header');
  const f=document.getElementById('site-footer');
  if(h)h.innerHTML=header;
  if(f)f.innerHTML=footer;
})();
