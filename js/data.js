// Glossary - Product catalog
// All prices in INR (₹)
window.PRODUCTS = [
  // Vegetables
  {id:'beetroot',  name:'Healthy Fresh Round Shape Raw Beetroot', cat:'Vegetables', price:79,  old:99,  rating:4.8, img:'assets/images/p-beetroot.png',  desc:'Farm-fresh organic beetroots, hand-picked and rich in iron and folate. Perfect for salads, juices, and roasting. Sourced from certified organic farms in Maharashtra.'},
  {id:'cabbage',   name:'Fresh Cabbage in Best Price From Garden',   cat:'Vegetables', price:49,  old:65,  rating:4.6, img:'assets/images/p-cabbage.png',   desc:'Crisp, green cabbage straight from the garden. Excellent source of vitamin K and C. Ideal for stir-fries, salads, and Indian sabzis.'},
  {id:'carrot',    name:'Organic Carrot from Fresh Garden',          cat:'Vegetables', price:89,  old:120, rating:4.9, img:'assets/images/p-carrot.png',    desc:'Sweet, crunchy organic carrots loaded with beta-carotene. Great raw, juiced, or in your favourite gajar halwa.'},
  {id:'spinach',   name:'Green Spinach Leaves with Water Drops',     cat:'Vegetables', price:39,  old:55,  rating:4.7, img:'assets/images/p-spinach.png',   desc:'Tender baby spinach leaves, washed and ready to cook. Packed with iron, calcium, and antioxidants.'},
  {id:'tomato',    name:'Farm Fresh Red Tomatoes on the Vine',       cat:'Vegetables', price:45,  old:60,  rating:4.5, img:'assets/images/p-tomato.png',    desc:'Vine-ripened tomatoes bursting with flavour. The kitchen staple for curries, salads, and chutneys.'},
  {id:'broccoli',  name:'Premium Green Broccoli Florets',            cat:'Vegetables', price:129, old:160, rating:4.6, img:'assets/images/p-broccoli.png',  desc:'High-quality broccoli heads, naturally grown without pesticides. A nutrient powerhouse for steaming or stir-frying.'},

  // Fruits
  {id:'banana',    name:'Ripe Yellow Bananas (Dozen)',               cat:'Fruits',     price:59,  old:75,  rating:4.8, img:'assets/images/p-banana.png',    desc:'Naturally ripened bananas, rich in potassium and energy. Perfect for breakfast, smoothies, or quick snacks.'},
  {id:'avocado',   name:'Hass Avocado Premium Quality',              cat:'Fruits',     price:189, old:240, rating:4.7, img:'assets/images/p-avocado.png',   desc:'Creamy hass avocados, perfect for guacamole, salads, and toasts. Loaded with healthy monounsaturated fats.'},
  {id:'apple',     name:'Kashmiri Red Apples (1 kg)',                cat:'Fruits',     price:199, old:260, rating:4.9, img:'assets/images/p-apple.png',     desc:'Crisp, juicy apples from the orchards of Kashmir. Sweet flavour and excellent storage life.'},
  {id:'watermelon',name:'Sweet Seedless Watermelon Slice',           cat:'Fruits',     price:99,  old:130, rating:4.6, img:'assets/images/p-watermelon.png',desc:'Juicy, refreshing watermelon — the perfect summer hydration snack. Naturally sweet and seedless.'},

  // Meat
  {id:'beef',      name:'Real Raw Beef Meat From Farm',              cat:'Meat',       price:649, old:799, rating:4.6, img:'assets/images/p-beef.png',      desc:'Premium quality, fresh-cut beef from grass-fed farm cattle. Hygienically processed and vacuum-packed.'},
  {id:'lamb',      name:'Sheep Meat Ram Lamb with Ribs',             cat:'Meat',       price:899, old:1099,rating:4.7, img:'assets/images/p-lamb.png',      desc:'Tender lamb chops with ribs — perfect for biryanis, kebabs, and roasts. Sourced from local farms.'},
  {id:'chicken',   name:'Fresh Frozen Chicken — Best High Quality',  cat:'Meat',       price:299, old:380, rating:4.8, img:'assets/images/p-chicken.png',   desc:'Whole farm-raised chicken, hormone-free and fresh. Cleaned and ready for your favourite recipes.'},
  {id:'fish',      name:'Atlantic Salmon Fillet (Fresh)',            cat:'Meat',       price:799, old:999, rating:4.5, img:'assets/images/p-fish.png',      desc:'Premium salmon fillet rich in Omega-3. Ideal for grilling, baking, or Indian curries.'},

  // Dairy
  {id:'milk',      name:'Organic Cow Milk (1 Litre)',                cat:'Dairy',      price:79,  old:95,  rating:4.9, img:'assets/images/p-milk.png',      desc:'100% pure cow milk from grass-fed cows. No preservatives, no additives — just fresh, creamy milk.'},
  {id:'cheese',    name:'Aged Cheddar Cheese Block (200g)',          cat:'Dairy',      price:299, old:359, rating:4.7, img:'assets/images/p-cheese.png',    desc:'Rich, sharp aged cheddar cheese. Perfect for sandwiches, pasta, and cheese boards.'},
  {id:'yogurt',    name:'Fresh Homestyle Yogurt (500g)',             cat:'Dairy',      price:69,  old:85,  rating:4.8, img:'assets/images/p-yogurt.png',    desc:'Thick, creamy yogurt made from fresh milk. Probiotic and great for digestion.'},
  {id:'butter',    name:'Pure Salted Butter (250g)',                 cat:'Dairy',      price:159, old:189, rating:4.6, img:'assets/images/p-butter.png',    desc:'Creamy salted butter churned from fresh cream. Adds richness to every dish.'},

  // Snacks
  {id:'chips',     name:'Crispy Salted Potato Chips (150g)',         cat:'Snacks',     price:49,  old:65,  rating:4.5, img:'assets/images/p-chips.png',     desc:'Light, crunchy potato chips with the perfect amount of salt. Ideal for tea-time snacking.'},
  {id:'cookies',   name:'Belgian Chocolate Chip Cookies (Pack of 12)',cat:'Snacks',    price:139, old:170, rating:4.8, img:'assets/images/p-cookies.png',   desc:'Soft-baked cookies loaded with rich Belgian chocolate chips. Indulgence in every bite.'},
  {id:'nuts',      name:'Mixed Dry Fruits & Nuts (500g)',            cat:'Snacks',     price:599, old:749, rating:4.9, img:'assets/images/p-nuts.png',      desc:'Premium mix of almonds, cashews, raisins, and walnuts. Healthy, energy-rich snack.'},
  {id:'chocolate', name:'Dark Chocolate Bar 70% Cacao',              cat:'Snacks',     price:179, old:220, rating:4.7, img:'assets/images/p-chocolate.png', desc:'Rich, smooth dark chocolate with 70% cacao. Antioxidant-rich and indulgent.'},

  // Beverages
  {id:'juice',     name:'Cold-Pressed Orange Juice (1L)',            cat:'Beverages',  price:149, old:189, rating:4.6, img:'assets/images/p-juice.png',     desc:'100% pure orange juice, cold-pressed and free of added sugar. Refreshing and healthy.'},
  {id:'tea',       name:'Premium Assam Black Tea (250g)',            cat:'Beverages',  price:189, old:240, rating:4.8, img:'assets/images/p-tea.png',       desc:'Strong, malty Assam tea leaves — perfect for the classic Indian chai.'},
  {id:'coffee',    name:'Arabica Roasted Coffee Beans (250g)',       cat:'Beverages',  price:399, old:499, rating:4.9, img:'assets/images/p-coffee.png',    desc:'Single-origin Arabica beans, freshly roasted. Smooth, aromatic, with a balanced flavour.'},
  {id:'water',     name:'Mineral Water Bottle (1L pack of 6)',       cat:'Beverages',  price:120, old:150, rating:4.5, img:'assets/images/p-water.png',     desc:'Pure, mineral-rich drinking water from natural springs. Family pack of 6 bottles.'},

  // Daily essentials
  {id:'rice',      name:'Premium Basmati Rice (5 kg)',               cat:'Essentials', price:649, old:799, rating:4.9, img:'assets/images/p-rice.png',      desc:'Aged long-grain basmati rice — fluffy, aromatic, and perfect for biryanis and pulaos.'},
  {id:'flour',     name:'Whole Wheat Atta Flour (10 kg)',            cat:'Essentials', price:499, old:620, rating:4.7, img:'assets/images/p-flour.png',     desc:'Stone-ground whole wheat flour for soft, healthy rotis and chapatis.'},
  {id:'oil',       name:'Cold-Pressed Sunflower Oil (1L)',           cat:'Essentials', price:229, old:289, rating:4.6, img:'assets/images/p-oil.png',       desc:'Pure cold-pressed sunflower oil — light, healthy, and ideal for everyday Indian cooking.'},
  {id:'dal',       name:'Toor Dal Yellow Lentils (1 kg)',            cat:'Essentials', price:179, old:220, rating:4.8, img:'assets/images/p-dal.png',       desc:'Premium quality toor dal — clean, sorted, and rich in protein. Staple for every Indian kitchen.'}
];
