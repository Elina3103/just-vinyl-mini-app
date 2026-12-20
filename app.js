const collections = [
  {id:"carlas",name:"Carlas",subtitle:"Цветной TPU",number:"01",kind:"COLOR TPU",tone:"warm"},
  {id:"oversall",name:"Oversall",subtitle:"Цветной PPF",number:"02",kind:"COLOR PPF",tone:"blue"},
  {id:"formula",name:"Formula PPF",subtitle:"Защитная плёнка",number:"03",kind:"PAINT PROTECTION",tone:"silver"},
  {id:"crystal",name:"Crystal",subtitle:"Прозрачный PPF",number:"04",kind:"CLEAR PPF",tone:"ice"},
  {id:"nar",name:"Nar",subtitle:"Защитные решения",number:"05",kind:"PROTECTION",tone:"dark"},
  {id:"nar-color",name:"Nar Color",subtitle:"Цветная коллекция",number:"06",kind:"COLOR SERIES",tone:"red"},
  {id:"spectroll",name:"Spectroll",subtitle:"Защитный PPF",number:"07",kind:"SURFACE FILM",tone:"violet"}
];

// Демонстрационные позиции. Перед публикацией ассортимент и характеристики нужно сверить с каталогами поставщиков.
let cart = JSON.parse(localStorage.getItem("justVinylCart") || "[]");

function saveCart(){
  localStorage.setItem("justVinylCart", JSON.stringify(cart));
}
function updateCartCount(){
  const cartCount = document.querySelector("#cartCount");

  if(!cartCount) return;

  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.textContent = total;
}

function renderCart(){
  const cartItems = document.querySelector("#cartItems");
  const cartTotal = document.querySelector("#cartTotal");

  if(!cartItems || !cartTotal) return;

  if(cart.length === 0){
    cartItems.innerHTML = '<p class="cart-empty">Ваша корзина пока пуста</p>';
    cartTotal.textContent = "0";
    updateCartCount();
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if(!product) return "";

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${product.name}</strong>
          <span>${product.article ? "Артикул: " + product.article : "JUST VINYL"}</span>
        </div>
        <div class="cart-item-controls">
          <button class="cart-minus" data-id="${item.id}">−</button>
          <strong>${item.quantity}</strong>
          <button class="cart-plus" data-id="${item.id}">+</button>
          <button class="cart-remove" data-id="${item.id}">×</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotal.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartItems.querySelectorAll(".cart-plus").forEach(button=>{
    button.addEventListener("click",()=>{
      const item = cart.find(p => p.id === button.dataset.id);
      if(item) item.quantity++;
      saveCart();
      renderCart();
      updateCartCount();
    });
  });

  cartItems.querySelectorAll(".cart-minus").forEach(button=>{
    button.addEventListener("click",()=>{
      const item = cart.find(p => p.id === button.dataset.id);
      if(item) item.quantity--;

      cart = cart.filter(p => p.quantity > 0);
      saveCart();
      renderCart();
      updateCartCount();
    });
  });

  cartItems.querySelectorAll(".cart-remove").forEach(button=>{
    button.addEventListener("click",()=>{
      cart = cart.filter(p => p.id !== button.dataset.id);
      saveCart();
      renderCart();
      updateCartCount();
    });
  });

  updateCartCount();
}

const products = [
  {
    id:"formula-gloss",
    collection:"formula",
    name:"Formula PPF Gloss",
    type:"gloss",
    article:"",
    color:"Прозрачная",
    finish:"Глянцевая",
    thickness:"",
    roll:"",
    material:"Полиуретан",
    image:"",
    description:"Глянцевая защитная полиуретановая плёнка. Точные характеристики уточняются."
  },
  {
    id:"formula-matte",
    collection:"formula",
    name:"Formula PPF Matte",
    type:"matte",
    article:"",
    color:"Прозрачная",
    finish:"Матовая",
    thickness:"",
    roll:"",
    material:"Полиуретан",
    image:"",
    description:"Матовая защитная полиуретановая плёнка. Точные характеристики уточняются."
  },
  {
    id:"crystal-gloss",
    collection:"crystal",
    name:"Crystal Gloss",
    type:"gloss",
    article:"",
    color:"Прозрачная",
    finish:"Глянцевая",
    thickness:"",
    roll:"",
    material:"PPF",
    image:"",
    description:"Прозрачная глянцевая защитная плёнка."
  },
  {
    id:"spectroll-satin",
    collection:"spectroll",
    name:"Spectroll Satin",
    type:"matte",
    article:"",
    color:"",
    finish:"Сатиновая",
    thickness:"",
    roll:"",
    material:"PPF",
    image:"",
    description:"Сатиновая защитная плёнка."
  },
  {
    id:"oversall-color",
    collection:"oversall",
    name:"Oversall Color PPF",
    type:"color",
    article:"",
    color:"",
    finish:"",
    thickness:"",
    roll:"",
    material:"Цветной PPF",
    image:"",
    description:"Цветная полиуретановая плёнка. Палитра уточняется."
  },
  {
  id:"carlas-charcoal-gray",
  collection:"carlas",
  name:"CARLAS Charcoal Gray",
  type:"color",
  article:"CLS-TPU5507D",
  color:"Charcoal Gray",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6433-3664-4736-a337-333632616637/89af603365c86e87f60ab6cef1802dc3.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-desert-yellow",
  collection:"carlas",
  name:"CARLAS Desert Yellow",
  type:"color",
  article:"CLS-TPU5502S",
  color:"Desert Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3132-3938-4466-a630-373866363338/afbe659b55a4c0036def0a5cfa80677d.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-francesca-green",
  collection:"carlas",
  name:"CARLAS Francesca Green",
  type:"color",
  article:"CLS-TPU5504F",
  color:"Francesca Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6239-3538-4333-b638-376564363736/c9b2bde07a0f7c000f088330bfbfffae.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-nardo-gray",
  collection:"carlas",
  name:"CARLAS Nardo Gray",
  type:"color",
  article:"CLS-TPU5507S",
  color:"Nardo Gray",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6261-3833-4162-b432-336663373835/be55db789e3b55bf7c1c4afce94ad795.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-khaki-green",
  collection:"carlas",
  name:"CARLAS Khaki Green",
  type:"color",
  article:"CLS-TPU5504K",
  color:"Khaki Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6535-3437-4661-b939-326462633831/804dc2d1874af429034cba465bedb18a.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-nlo-cloud-yellow",
  collection:"carlas",
  name:"CARLAS NIO Cloud Yellow",
  type:"color",
  article:"CLS-TPU5502Y",
  color:"NIO Cloud Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3739-3461-4330-b064-633630646562/3a158515868cb5faae59e59228f9c292.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-oolong-milk-tea-pink",
  collection:"carlas",
  name:"CARLAS Oolong Milk Tea Pink",
  type:"color",
  article:"CLS-TPU5513W",
  color:"Oolong Milk Tea Pink",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3134-3463-4565-b436-386130373134/034c7d44936c696c2ea8ac6af21541c7.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-acidic-green",
  collection:"carlas",
  name:"CARLAS Porsche Acidic Green",
  type:"color",
  article:"CLS-TPU5504X",
  color:"Porsche Acidic Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3865-6333-4564-a362-396361333130/bd22989ff0367f644d593b4341649c22.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-pure-white",
  collection:"carlas",
  name:"CARLAS Pure White",
  type:"color",
  article:"CLS-TPU5509",
  color:"Pure White",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6330-3438-4862-a165-633733386362/352069cfa45075917f525fe8b3dedfbc.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-sahara-yellow",
  collection:"carlas",
  name:"CARLAS Sahara Yellow",
  type:"color",
  article:"CLS-TPU5502L",
  color:"Sahara Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6635-3231-4962-b262-616639326466/8a5af039b45e8896f981294f5fd9b1e0.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-audi-sky-grey",
  collection:"carlas",
  name:"CARLAS Audi Sky Grey",
  type:"color",
  article:"CLS-TPU5307T",
  color:"Audi Sky Grey",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3836-3362-4035-b032-316430653330/6b978824b21df2f61120013e4ca6a3e6.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-aurora-shadow-blue",
  collection:"carlas",
  name:"CARLAS Aurora Shadow Blue",
  type:"color",
  article:"CLS-TPU5305X",
  color:"Aurora Shadow Blue",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6330-3564-4232-b338-333162343135/925133e422502991a981a4fa3bf0c9a0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-berry",
  collection:"carlas",
  name:"CARLAS Berry",
  type:"color",
  article:"CLS-TPU213",
  color:"Berry",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6365-6237-4161-b862-656530623135/c79d086c748c460f0c82c73b88666510.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-byron-bay-blue",
  collection:"carlas",
  name:"CARLAS Byron Bay Blue",
  type:"color",
  article:"CLS-TPU5305B",
  color:"Byron Bay Blue",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3430-6333-4635-b664-666265616330/19b687f43c49ceba05101c63525e954a.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-dark-green-pearl",
  collection:"carlas",
  name:"CARLAS Dark Green Pearl",
  type:"color",
  article:"CLS-TPU5304",
  color:"Dark Green Pearl",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6531-3530-4436-b035-353161393835/12fe5874485c33b55620b24ac004997c.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-iron-oxide-black",
  collection:"carlas",
  name:"CARLAS Iron Oxide Black",
  type:"color",
  article:"CLS-TPU5306",
  color:"Iron Oxide Black",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3365-3032-4532-a531-653565383034/b6031d3c43a90deb87c31a91478bfca9.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-jade-hairpin-charm-gold",
  collection:"carlas",
  name:"CARLAS Jade Hairpin Charm Gold",
  type:"color",
  article:"CLS-TPU8604Y",
  color:"Jade Hairpin Charm Gold",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6134-6234-4637-b564-636439316633/d8056f30397829ac1908c48efc0e8540.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-limerock-grey",
  collection:"carlas",
  name:"CARLAS Limerock Grey",
  type:"color",
  article:"CLS-TPU5507Q",
  color:"Limerock Grey",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6537-3532-4164-a161-353063626532/efcfb6f0a38cbe5ce15ad9920af109fd.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-urban-bamboo",
  collection:"carlas",
  name:"CARLAS Porsche Urban Bamboo",
  type:"color",
  article:"CLS-TPU5304C",
  color:"Porsche Urban Bamboo",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6635-3266-4463-b438-636233323130/3fb3313dd5946dd6fed3a3d63dabf2c4.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tesla-satin-ceramic-white",
  collection:"carlas",
  name:"CARLAS Tesla Satin Ceramic White",
  type:"color",
  article:"CLS-TPU5309",
  color:"Tesla Satin Ceramic White",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3464-3737-4665-a238-613861313966/9720c187bb49d6a01c26d2f7c6d1298d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-volcano-gray",
  collection:"carlas",
  name:"CARLAS Volcano Grey",
  type:"color",
  article:"CLS-TPU5507H",
  color:"Volcano Gray",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3033-6435-4363-a235-383566653564/f54a5be9e4ca5cf81b6d4e2d229dbbd3.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-piemont-red",
  collection:"carlas",
  name:"CARLAS Piemont Red",
  type:"color",
  article:"CLS-TPU7101D",
  color:"Piemont Red",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3338-3732-4064-a137-373830373362/20619d2515b9dc473e2cb86278cd85e0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-azurite-black",
  collection:"carlas",
  name:"CARLAS Azurite Black",
  type:"color",
  article:"CLS-TPU5505D",
  color:"Azurite Black",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6230-3065-4264-b833-386134636232/c1e5c9dc5a971143e975e4f74ed21697.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-beetroot purple",
  collection:"carlas",
  name:"CARLAS Beetroot Purple",
  type:"color",
  article:"CLS-TPU5620",
  color:"Beetroot Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3230-3330-4230-a137-396161396437/1590d65e72141aa7345ba0b9bc52cecc.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-british-racing-green",
  collection:"carlas",
  name:"CARLAS British Racing Green",
  type:"color",
  article:"CLS-TPU5504E",
  color:"British Racing Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3937-3033-4538-b339-336230346536/fb463814bb2d7ea2f71dd954ab0bf5d6.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-shiny-green",
  collection:"carlas",
  name:"CARLAS Shiny Green",
  type:"color",
  article:"CLS-TPU5504Q",
  color:"Shiny Green",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6563-6239-4131-b262-636466316330/c263179d26287104241c1ccfc47b2a89.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-champangne-pearl",
  collection:"carlas",
  name:"CARLAS Champagne Pearl",
  type:"color",
  article:"CLS-TPU",
  color:"Champagne Pearl",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3738-3265-4630-b966-633437373733/TPU_Champagne_Pearl.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-chanel-yellow",
  collection:"carlas",
  name:"CARLAS Chanel Yellow",
  type:"color",
  article:"CLS-TPU5502X",
  color:"Chanel Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3463-6132-4131-a363-376131373563/4ecea3c9e339213d9cf71aee51c77594.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-crystal-lemon-yellow",
  collection:"carlas",
  name:"CARLAS Crystal Lemon Yellow",
  type:"color",
  article:"CLS-TPU5502N",
  color:"Crystal Lemon Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6538-6636-4131-b466-303733343036/a6eb4017595289d346e0f9fe5b5b2cec.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-cuban-sand",
  collection:"carlas",
  name:"CARLAS Cuban Sand",
  type:"color",
  article:"CLS-TPU5502B",
  color:"Cuban Sand",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3532-3535-4064-b136-643438343463/32bb07550535018707ae6bacd446eebb.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-ferrari-red",
  collection:"carlas",
  name:"CARLAS Ferrari Red",
  type:"color",
  article:"CLS-TPU5501",
  color:"Ferrari Red",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6362-6335-4334-b337-383763343731/e187d1657e655a5fc97c852cfec4fd62.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-glacier-blue",
  collection:"carlas",
  name:"CARLAS Glacier Blue",
  type:"color",
  article:"CLS-TPU5505L",
  color:"Glacier Blue",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3436-6531-4433-b030-363763316163/7fb054f3334002c9da4d45fbbb6c45f7.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-silver-pearl",
  collection:"carlas",
  name:"CARLAS Silver Pearl",
  type:"color",
  article:"CLS-TPU5508GT",
  color:"Silver Pearl",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3163-3737-4637-a435-333836316634/TPU_GT_Silver_Pearl.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-marina-bay-blue",
  collection:"carlas",
  name:"CARLAS Marina Bay Blue",
  type:"color",
  article:"CLS-TPU5505H",
  color:"Marina Bay Blue",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3965-6331-4665-a362-666530353062/f68b2c9f16c88612a89f2cdc14967ff3.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-mclaren-orange",
  collection:"carlas",
  name:"CARLAS Mclaren Orange",
  type:"color",
  article:"CLS-TPU5512K",
  color:"Mclaren Orange",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3032-3166-4535-b833-643632333161/e24d7db7d67166681206346e9ec023cb.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-miami-blue",
  collection:"carlas",
  name:"CARLAS Miami Blue",
  type:"color",
  article:"CLS-TPU5505T",
  color:"Miami Blue",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6465-3939-4634-b233-393532646136/949efd7d918e275193a9c566d4b67102.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-misty-gray-purple",
  collection:"carlas",
  name:"CARLAS Misty Gray Purple",
  type:"color",
  article:"CLS-TPU5520Q",
  color:"Misty Gray Purple",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6239-3538-4233-a432-343135333763/98e594e2975464c68e41c44274a341e5.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-murky-forest",
  collection:"carlas",
  name:"CARLAS Murky Forest",
  type:"color",
  article:"CLS-TPU5504P",
  color:"Murky Forest",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6132-6134-4264-b636-616635653932/b758f9b1d57df3fd3495f3edd59bcb10.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-cadmiun-green",
  collection:"carlas",
  name:"CARLAS Cadmium Green",
  type:"color",
  article:"CLS-TPU5504Y",
  color:"Cadmium Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6162-3961-4064-a664-626262373666/207933794658f01b90504bddc06607bd.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-peach-pink",
  collection:"carlas",
  name:"CARLAS Peach Pink",
  type:"color",
  article:"CLS-TPU5513L",
  color:"Peach Pink",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3963-3133-4163-b066-646337633638/TPU_Peach_Pink.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-peppa-pink",
  collection:"carlas",
  name:"CARLAS Peppa Pink",
  type:"color",
  article:"CLS-TPU5513P",
  color:"Peppa Pink",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3038-3163-4239-b162-653566356239/a1a2bbf6c6fc55c05ecb3fc7c775e349.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-piano-black",
  collection:"carlas",
  name:"CARLAS Piano Black",
  type:"color",
  article:"CLS-TPU5506",
  color:"Piano Black",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3962-3333-4035-a530-343132393934/TPU_Piano_Black.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-gray-mysterious-green",
  collection:"carlas",
  name:"CARLAS Porsche Gray Mysterious Green",
  type:"color",
  article:"CLS-TPU5504N",
  color:"Porsche Gray Mysterious Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6131-3630-4633-a230-356666643263/1aa048d74bbc5b2428bb40f1b2e23b3d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-signal-green",
  collection:"carlas",
  name:"CARLAS Porsche Signal Green",
  type:"color",
  article:"CLS-TPU5504",
  color:"Porsche Signal Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6164-3336-4564-a461-623537666232/6a350a645dd1cc4bc6c2454141144fc9.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-signal-yellow",
  collection:"carlas",
  name:"CARLAS Porsche Signal Yellow",
  type:"color",
  article:"CLS-TPU5502H",
  color:"Porsche Signal Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6538-3965-4535-a630-383735643830/5ab16fb6a740e84404b24e3e1f5584b9.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-provence-purple",
  collection:"carlas",
  name:"CARLAS Provence Purple",
  type:"color",
  article:"CLS-TPU5520P",
  color:"Provence Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3130-3530-4936-a236-306431613133/830226bbaa8aeb8c819784a79d472590.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-purple-pearl",
  collection:"carlas",
  name:"CARLAS Purple Pearl",
  type:"color",
  article:"CLS-TPU5520Z",
  color:"Purple Pearl",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3132-6365-4762-b732-343034373937/TPU_Purple_Pearl.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-rally-red",
  collection:"carlas",
  name:"CARLAS Rally Red",
  type:"color",
  article:"CLS-TPU5501H",
  color:"Rally Red",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3163-3737-4963-a530-376231383865/a3cf1060f3a3af5e348fcc99a9a4e214.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-seashell-pink",
  collection:"carlas",
  name:"CARLAS Seashell Pink",
  type:"color",
  article:"CLS-TPU5513B",
  color:"Seashell Pink",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3933-6238-4261-b262-386465373639/TPU_Seashell_Pink.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-silver-purple-metallic",
  collection:"carlas",
  name:"CARLAS Silver Purple Metallic",
  type:"color",
  article:"CLS-TPU5520H",
  color:"Silver Purple Metallic",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6366-3930-4433-a135-316136383963/e405af1c1c08cd984025b60df2c9bd1b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-sublime",
  collection:"carlas",
  name:"CARLAS Sublime",
  type:"color",
  article:"CLS-TPU5007Y",
  color:"Sublime",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6534-3638-4535-a333-393130313465/eca57a4d45e2ded263e61dc1bd5e8331.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-sunflower-yellow",
  collection:"carlas",
  name:"CARLAS Sunflower Yellow",
  type:"color",
  article:"CLS-TPU5502K",
  color:"Sunflower Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3539-6331-4064-a234-333333306166/fa9da1f24a60c6efa271abaaa513fdba.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-verde-mantis",
  collection:"carlas",
  name:"CARLAS Verde Mantis",
  type:"color",
  article:"CLS-TPU5504W",
  color:"Verde Mantis",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3337-3631-4935-b263-643137633664/20603990f236cdc9c3bd09b7e351043e.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-violet-light",
  collection:"carlas",
  name:"CARLAS Violet Light",
  type:"color",
  article:"CLS-TPU5520R",
  color:"Violet Light",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6133-6233-4134-a633-356362306632/1c7818cb68451916fa38aaf5cbac7016.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-bentley-passion-pink",
  collection:"carlas",
  name:"CARLAS Bentley Passion Pink",
  type:"color",
  article:"CLS-TPU5313",
  color:"Bentley Passion Pink",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3032-3863-4061-a266-313236663437/737e1c168b045f58b9efb43602864904.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-black-flash-green",
  collection:"carlas",
  name:"CARLAS Black Fash Green",
  type:"color",
  article:"CLS-TPU6604Z",
  color:"Black Fash Green",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6362-3935-4064-a164-396333313237/dd2281810b36dd988599de2abc2681d4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-black-plum",
  collection:"carlas",
  name:"CARLAS Black Plum",
  type:"color",
  article:"CLS-TPU5501Q",
  color:"Black Plum",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6533-3063-4831-b333-626338356261/aa7f093d9a0fa0ce03e0e6a887676936.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-bluestone-muave",
  collection:"carlas",
  name:"CARLAS Bluestone Mauve",
  type:"color",
  article:"CLS-TPU8605",
  color:"Bluestone Mauve",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6131-3937-4562-b564-396137373033/0a69ce217865807f50e1c3bb51dd8fae.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-BMW-isle-of-man-green",
  collection:"carlas",
  name:"CARLAS BMW Isle Of Man Green",
  type:"color",
  article:"CLS-TPU5304B",
  color:"BMW Isle Of Man Green",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3566-6361-4433-b637-303231663734/TPU_BMW_Isle_of_Man_.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-colorful-silver-stars",
  collection:"carlas",
  name:"CARLAS Colorful Silver Stars",
  type:"color",
  article:"CLS-TPU2608C",
  color:"Colorful Silver Stars",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3336-6631-4266-a165-393263343462/TPU_Colorful_Silver_.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-golden-lotus-orange",
  collection:"carlas",
  name:"CARLAS Golden Lotus Orange",
  type:"color",
  article:"CLS-TPU5312",
  color:"Golden Lotus Orange",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6636-6562-4338-b234-343137343433/TPU_Golden_Lotus_Ora.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-emerald-green",
  collection:"carlas",
  name:"CARLAS Emerald Green",
  type:"color",
  article:"CLS-TPU5304Z",
  color:"Emerald Green",
  finish:"Глянцевый Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6233-3662-4164-b339-373762373764/7ff911f2ede838c4c15b192ee121c3b6.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-gray-lily",
  collection:"carlas",
  name:"CARLAS Gray Lily",
  type:"color",
  article:"CLS-TPU3309",
  color:"Gray Lily",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3036-6638-4638-b362-353334346461/5cb3802eb10588cee047731a4c8077c4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-glossy-green-gold",
  collection:"carlas",
  name:"CARLAS Glossy Green/Gold",
  type:"color",
  article:"CLS-TPU8604E",
  color:"Glossy Green/Gold",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6666-6564-4265-b839-616139323463/9f14dc90e384aa90bdd2030f47cfdd26.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-greenstone-hyacinth",
  collection:"carlas",
  name:"CARLAS Greenstone Hyacinth",
  type:"color",
  article:"CLS-TPU8604",
  color:"Greenstone Hyacinth",
  finish:"Глянцевый Хамелеон",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3430-3438-4465-b831-613964313138/TPU_Greenstone_Hyaci.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-ideal-green",
  collection:"carlas",
  name:"CARLAS Ideal Green",
  type:"color",
  article:"CLS-TPU5304X",
  color:"Ideal Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3361-6231-4736-a330-613061656132/95b173102168f4f9e00cc1cc004e85ab.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-jaguar-black-rose",
  collection:"carlas",
  name:"CARLAS Jaguar Black Rose",
  type:"color",
  article:"CLS-TPU5306B",
  color:"Jaguar Black Rose",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6337-3966-4733-b731-323133356537/d44792c2ca9c476ec37498d2b66d62de.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-lacquer-metal-jade-crimson",
  collection:"carlas",
  name:"CARLAS Lacquer Metal Jade Crimson",
  type:"color",
  article:"CLS-TPU5301Y",
  color:"Lacquer Metal Jade Crimson",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3839-3031-4163-a362-633265393232/TPU_Lacquer_Metal_Ja.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-lambency-rose-violet",
  collection:"carlas",
  name:"CARLAS Lambency Rose Violet",
  type:"color",
  article:"CLS-TPU5513Q",
  color:"Lambency Rose Violet",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3131-3637-4364-b839-363238613739/TPU_Lambency_Rose_Vi.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-glossy-purple-gold",
  collection:"carlas",
  name:"CARLAS Glossy Purple/Gold",
  type:"color",
  article:"CLS-TPU8620E",
  color:"Glossy Purple/Gold",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3863-6631-4138-b636-366165326330/0543d7e29bcfde8bbdb0e0ef41cb1f9c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-magic-volcano-gray",
  collection:"carlas",
  name:"CARLAS Magic Volcano Gray",
  type:"color",
  article:"CLS-TPU5007H",
  color:"Magic Volcano Gray",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6233-3764-4135-a136-396639613436/231a1b1de03a96599a1b935e96b87337.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-marple-yellow",
  collection:"carlas",
  name:"CARLAS Maple Yellow",
  type:"color",
  article:"CLS-TPU5302F",
  color:"Maple Yellow",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6232-3034-4937-b563-653339643763/a62a5e85061fe901a30f82130370d963.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-midnight-blue",
  collection:"carlas",
  name:"CARLAS Midnight Blue",
  type:"color",
  article:"CLS-TPU5305Y",
  color:"Midnight Blue",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6262-6330-4466-b833-656333643933/2b071fde13bef29ec2f6dab3384c410d.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-mountain-aster-purple",
  collection:"carlas",
  name:"CARLAS Mountain Aster Purple",
  type:"color",
  article:"CLS-TPU5320",
  color:"Mountain Aster Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3263-3332-4164-b434-656362326266/1891630c2099b486dad80baecbda39f9.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-passion-sunset-orange",
  collection:"carlas",
  name:"CARLAS Passion Sunset Orange",
  type:"color",
  article:"CLS-TPU5312Q",
  color:"Passion Sunset Orange",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3137-6261-4936-b839-363132666335/1ab8d6cec9c4e19bde6e1c9b2628feb7.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-crystal-blue",
  collection:"carlas",
  name:"CARLAS Porsche Crystal Blue",
  type:"color",
  article:"CLS-TPU5305J",
  color:"Porsche Crystal Blue",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3533-6366-4432-a235-366631303761/0f738f4b91d28fac674212a34133f8f4.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-purple-haze-fairy",
  collection:"carlas",
  name:"CARLAS Purple Haze Fairy",
  type:"color",
  article:"CLS-TPU8620",
  color:"Purple Haze Fairy",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6333-3231-4166-b561-303631373133/32104e8eeccce35159d4957a6583f255.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-rosemary-purple",
  collection:"carlas",
  name:"CARLAS Rosemary Purple",
  type:"color",
  article:"CLS-TPU5320Y",
  color:"Rosemary Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6461-3962-4862-a635-653834643336/e4ff774c6a4dca873c69190e5e7f4529.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-rosy-purple",
  collection:"carlas",
  name:"CARLAS Rosy Purple",
  type:"color",
  article:"CLS-TPU5320X",
  color:"Rosy Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6666-6463-4439-a331-646261303030/TPU_rosy_purple.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-silver-stars",
  collection:"carlas",
  name:"CARLAS Silver Stars",
  type:"color",
  article:"CLS-TPU5508S",
  color:"Silver Stars",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3938-3531-4437-a663-623031643331/TPu_Silver_Stars.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-spiritual-purple",
  collection:"carlas",
  name:"CARLAS Spiritual Purple",
  type:"color",
  article:"CLS-TPU5320L",
  color:"Spiritual Purple",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3739-3131-4737-a433-363937343233/7d8c8e9a2bba16ceb0b87f2b72d3b77d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-starrysky-gray",
  collection:"carlas",
  name:"CARLAS StarrySky Gray",
  type:"color",
  article:"CLS-TPU5507K",
  color:"StarrySky Gray",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6662-6335-4562-a333-346234656263/5cd919cef941187ed91f70a8803cba31.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-super-bright-metal-pine-green",
  collection:"carlas",
  name:"CARLAS Super Bright Metal Pine Green",
  type:"color",
  article:"CLS-TPU5304L",
  color:"Super Bright Metal Pine Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3233-6239-4039-a333-333633633539/123adaf100f5007dbd9fa7d801e7167c.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-super-bright-metal-red",
  collection:"carlas",
  name:"CARLAS Super Bright Metal Red",
  type:"color",
  article:"CLS-TPU5301D",
  color:"Super Bright Metal Red",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6230-3966-4035-b932-346261336462/TPU_Super_Bright_Met.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-super-bright-metallic-urban-beauty-silver",
  collection:"carlas",
  name:"CARLAS Super Bright Metallic Urban Beauty Silver",
  type:"color",
  article:"CLS-TPU5308",
  color:"Super Bright Metallic Urban Beauty Silver",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3035-3138-4631-a362-666537333634/TPU_Super_Bright_Met.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tesla-forest-green",
  collection:"carlas",
  name:"CARLAS Tesla Forest Green",
  type:"color",
  article:"CLS-TPU5304N",
  color:"Tesla Forest Green",
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6661-3461-4739-b535-623464383865/TPU_Tesla_Forest_Gre.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-",
  collection:"carlas",
  name:"CARLAS ",
  type:"color",
  article:"CLS-TPU",
  color:"",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-",
  collection:"carlas",
  name:"CARLAS ",
  type:"color",
  article:"CLS-TPU",
  color:"",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-",
  collection:"carlas",
  name:"CARLAS ",
  type:"color",
  article:"CLS-TPU",
  color:"",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-",
  collection:"carlas",
  name:"CARLAS ",
  type:"color",
  article:"CLS-TPU",
  color:"",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-matte-purple-gold",
  collection:"carlas",
  name:"CARLAS Matte Purple/Gold",
  type:"color",
  article:"CLS-TPUM8620E",
  color:"Purple/Gold",
  finish:"Матовая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS с эффектом перелива."
},
{
  id:"carlas-laser-black",
  collection:"carlas",
  name:"CARLAS Laser Black",
  type:"color",
  article:"CLS-TPU2606D",
  color:"Laser Black",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS."
},
{
  id:"carlas-diamond-silver",
  collection:"carlas",
  name:"CARLAS Diamond Silver",
  type:"color",
  article:"CLS-TPU8136",
  color:"Diamond Silver",
  finish:"Глянцевая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS с эффектом металлического оттенка."
},
  {
    id:"nar-color",
    collection:"nar-color",
    name:"Nar Color",
    type:"color",
    article:"",
    color:"",
    finish:"",
    thickness:"",
    roll:"",
    material:"PPF",
    image:"",
    description:"Цветная коллекция. Ассортимент уточняется."
  }
];

const categoryGrid=document.querySelector("#categoryGrid");
const productGrid=document.querySelector("#productGrid");
const searchInput=document.querySelector("#searchInput");
const productsTitle=document.querySelector("#productsTitle");
const dialog=document.querySelector("#productDialog");
const cartDialog = document.querySelector("#cartDialog");
const cartButton = document.querySelector("#cartButton");
const cartClose = document.querySelector("#cartClose");
const checkoutDialog = document.querySelector("#checkoutDialog");
const checkoutButton = document.querySelector("#checkoutButton");
const checkoutClose = document.querySelector("#checkoutClose");
const checkoutForm = document.querySelector("#checkoutForm");


if (checkoutForm) {
  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.querySelector("#customerName").value.trim();
    const phone = document.querySelector("#customerPhone").value.trim();

    if (cart.length === 0) {
      alert("Ваша корзина пуста!");
      return;
    }

    const items = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return product
        ? `${product.name} — ${item.quantity} рул.`
        : "";
    }).filter(Boolean);

    const total = cart.reduce(
      (sum, item) => sum + item.quantity, 0
    );

    const submitButton = checkoutForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "ОТПРАВКА...";

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          phone,
          items,
          total
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Ошибка отправки");
      }

      alert("Заявка успешно отправлена! Менеджер скоро свяжется с вами.");

      cart = [];
      saveCart();
      updateCartCount();
      renderCart();
      checkoutForm.reset();
      checkoutDialog.close();

    } catch (error) {
  console.error(error);
  alert(error.message || "Ошибка отправки заявки");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "ОТПРАВИТЬ ЗАЯВКУ";
    }
  });
}

if (checkoutButton && checkoutDialog) {
  checkoutButton.addEventListener("click", () => {
    cartDialog.close();
    checkoutDialog.showModal();
  });
}

if (checkoutClose && checkoutDialog) {
  checkoutClose.addEventListener("click", () => {
    checkoutDialog.close();
  });
}
if (cartButton && cartDialog) {
  cartButton.addEventListener("click", () => {
    renderCart();
    cartDialog.showModal();
  });
}

if (cartClose && cartDialog) {
  cartClose.addEventListener("click", () => {
    cartDialog.close();
  });
}
let selectedCollection="all",
    activeFilter="all",
    activeColor="all",
    favorites=new Set(),
    favoritesOnly=false;


function getProductColorGroup(p){
  const color = (
    (p.color || "") + " " +
    (p.name || "") + " " +
    (p.finish || "") + " " +
    (p.description || "")
  ).toLowerCase();

  if (
    color.includes("хамелеон") ||
    color.includes("chameleon")
  ){
    return "chameleon";
  }

  if (
    color.includes("прозрач") ||
    color.includes("transparent") ||
    color.includes("clear")
  ){
    return "transparent";
  }

  if(p.type !== "color") return "";

  const colorGroups = {
    black: ["black"],
    white: ["white"],
    gray: ["gray", "grey", "silver", "charcoal"],
    red: ["red", "crimson", "burgundy"],
    pink: ["pink", "rose", "peach"],
    orange: ["orange"],
    yellow: ["yellow", "gold"],
    green: ["green", "forest", "emerald", "jade"],
    blue: ["blue", "azure"],
    purple: ["purple", "violet", "plum", "mauve"],
    brown: ["brown", "bronze", "sand", "beige"]
  };

  for(const [group, words] of Object.entries(colorGroups)){
    if(words.some(word => color.includes(word))){
      return group;
    }
  }

  return "";
}

function getProductFinishGroup(p){
  const finish = (p.finish || "").toLowerCase();

  if(finish.includes("хром")) return "chrome";
  if(finish.includes("металлик")) return "metallic";
  if(finish.includes("сатин")) return "satin";
  if(finish.includes("мат")) return "matte";
  if(finish.includes("глянец")) return "gloss";

  return "";
}

function renderCategories(query=""){
  const q=query.toLowerCase().trim();
  const shown=collections.filter(c=>(c.name+" "+c.subtitle+" "+c.kind).toLowerCase().includes(q));
  categoryGrid.innerHTML=shown.map(c=>`
    <button class="category-card tone-${c.tone} ${selectedCollection===c.id?"selected":""}" data-id="${c.id}">
      <span class="category-top"><span>${c.number} / COLLECTION</span><b>↗</b></span>
      <span class="category-orbit"></span>
      <strong>${c.name}</strong>
      <small>${c.subtitle}</small>
      <span class="category-kind">${c.kind}</span>
    </button>`).join("");
  categoryGrid.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{
    selectedCollection=btn.dataset.id; favoritesOnly=false;
    productsTitle.textContent=collections.find(c=>c.id===selectedCollection).name;
    renderCategories(searchInput.value);renderProducts();
    document.querySelector("#productsSection").scrollIntoView({behavior:"smooth"});
  }));
}



function productCard(p){
  const c=collections.find(x=>x.id===p.collection);

  const finishNames={
    "Глянцевая":"ГЛЯНЕЦ",
    "Матовая":"МАТ",
    "Сатиновая":"САТИН",
    "Металлик":"МЕТАЛЛИК",
    "Хамелеон":"ХАМЕЛЕОН",
    "Хром":"ХРОМ"
  };

  const finishName=finishNames[p.finish] || "ЗАЩИТНАЯ";

  return `<article class="product-card" data-id="${p.id}">
    <div class="product-visual finish-${p.type}">
      ${p.image
        ? `<img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">`
        : `<span class="visual-code">${c?.number || "00"} / ${finishName}</span>
           <span class="visual-wordmark">JV</span>
           <span class="visual-corner">MATERIAL
PREVIEW</span>`
      }
    </div>
    <div class="product-info">
      <small>${c?.name || "COLLECTION"}</small>
      <h3>${p.name}</h3>
      <span class="finish-label">${finishName}</span>
      <p>${p.article ? "Артикул: "+p.article+" · " : ""}${p.finish || "Защитная поверхность"} <span>·</span> Подробнее ↗</p>
      <button class="add-to-cart-button" data-cart-id="${p.id}" type="button">
        В КОРЗИНУ <span>+</span>
      </button>
    </div>
  </article>`;
}




function bindProductCards(){
  productGrid.querySelectorAll(".product-card").forEach(card=>{
    card.addEventListener("click",()=>{
      openProduct(products.find(p=>p.id===card.dataset.id));
    });
  });

  productGrid.querySelectorAll(".add-to-cart-button").forEach(button=>{
    button.addEventListener("click",event=>{
      event.stopPropagation();

      const productId=button.dataset.cartId;
      const existing=cart.find(item=>item.id===productId);

      if(existing){
        existing.quantity+=1;
      }else{
        cart.push({
          id:productId,
          quantity:1
        });
      }

saveCart();
updateCartCount();

const item = cart.find(item => item.id === productId);

button.innerHTML = `В КОРЗИНЕ: ${item.quantity} ✓`;
button.classList.add("is-added");
    });
  });
}


function matchesProductFinish(p, filter){
  if(filter === "all") return true;

  const finish = (p.finish || "").toLowerCase();

  const finishGroups = {
    gloss: ["глянец", "глянцев"],
    matte: ["мат"],
    satin: ["сатин"],
    metallic: ["металлик"],
    chrome: ["хром"]
  };

  const words = finishGroups[filter] || [];

  return words.some(word => finish.includes(word));
}

function renderProducts(){
  let list = products.filter(p =>
    (selectedCollection === "all" || p.collection === selectedCollection) &&
    (activeFilter === "all" || getProductFinishGroup(p) === activeFilter) &&
    (activeColor === "all" || getProductColorGroup(p) === activeColor) &&
    (!favoritesOnly || favorites.has(p.id))
  );

  productGrid.innerHTML = list.length
    ? list.map(productCard).join("")
    : '<div class="empty-state">Пока нет позиций для отображения.</div>';

  bindProductCards();
}


function openProduct(p){

  if(!p)return;
  currentProductName = p.name;

  document.querySelector("#dialogCollection").textContent=
    collections.find(c=>c.id===p.collection)?.name||"JUST VINYL";

  document.querySelector("#dialogName").textContent=p.name;

  document.querySelector("#dialogArticle").textContent=
    p.article ? "Артикул: "+p.article : "";

  document.querySelector("#dialogDescription").textContent=
    p.description||"";

  const visual=document.querySelector("#dialogVisual");

  visual.innerHTML=p.image
    ? `<img src="${p.image}" alt="${p.name}">`
    : `<span>JV / MATERIAL STUDY</span>`;

  const specs=document.querySelector("#dialogSpecs");

  const fields=[
    ["Цвет",p.color],
    ["Поверхность",p.finish],
    ["Толщина",p.thickness],
    ["Размер рулона",p.roll],
    ["Тип материала",p.material]
  ];

  specs.innerHTML=fields
    .filter(([label,value])=>value)
    .map(([label,value])=>`
      <div class="spec-row">
        <span>${label}</span>
        <b>${value}</b>
      </div>
    `).join("");

  dialog.showModal();
}
function updateFavorites(){
  const favoritesCount = document.querySelector("#favoritesCount");
  const favoritesButton = document.querySelector("#favoritesButton");

  if(favoritesCount){
    favoritesCount.textContent = favorites.size;
  }

  if(favoritesButton){
    favoritesButton.classList.toggle("is-active", favoritesOnly);
  }
}

document.querySelector("#dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
let currentProductName = "";
const managerDialog = document.querySelector("#managerDialog");
const managerMessage = document.querySelector("#managerMessage");
const managerTelegram = document.querySelector("#managerTelegram");

document.querySelector("#requestButton").addEventListener("click", () => {
  const productName = document.querySelector("#dialogName").textContent.trim();

  const message = `Здравствуйте! Подскажите, пожалуйста, наличие плёнки ${productName}.`;

  managerMessage.value = message;

  managerTelegram.href = "https://t.me/just_vinyl_Elina";

  managerDialog.showModal();
});

document.querySelector("#managerClose").addEventListener("click", () => {
  managerDialog.close();
});
document.querySelector("#copyManagerMessage").addEventListener("click", async () => {
  const message = managerMessage.value;

  try {
    await navigator.clipboard.writeText(message);
    alert("Сообщение скопировано! Теперь вставьте его в Telegram.");
  } catch (error) {
    managerMessage.focus();
    managerMessage.select();
    managerMessage.setSelectionRange(0, message.length);

    alert("Выделите текст, нажмите «Копировать», затем вставьте его в Telegram.");
  }
});
document.querySelector("#showAllButton").addEventListener("click",()=>{
  selectedCollection="all";activeFilter="all";activeColor="all";favoritesOnly=false;
  document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));
  renderCategories(searchInput.value);renderProducts();updateFavorites();
});

document.querySelectorAll(".filter-chip").forEach(btn=>{
  btn.addEventListener("click",()=>{
    activeFilter = btn.dataset.filter;

    document.querySelectorAll(".filter-chip").forEach(b=>{
      b.classList.toggle("active", b === btn);
    });

    renderProducts();
  });
});

const colorFilterRow = document.querySelector("#colorFilterRow");

if(colorFilterRow){
  colorFilterRow.querySelectorAll(".color-filter").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeColor = btn.dataset.color;

      colorFilterRow.querySelectorAll(".color-filter").forEach(b=>{
        b.classList.toggle("active", b === btn);
      });

      renderProducts();
    });
  });
}

  activeFilter=btn.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(b=>
    b.classList.toggle("active",b===btn)
  );
  renderProducts();
}));
const colorFilterRow = document.querySelector("#colorFilterRow");

if(colorFilterRow){
  colorFilterRow.querySelectorAll(".color-filter").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeColor = btn.dataset.color;

      colorFilterRow.querySelectorAll(".color-filter").forEach(b=>{
        b.classList.toggle("active", b === btn);
      });

      renderProducts();
    });
  });
}
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.toLowerCase().trim();renderCategories(q);
  if(q){
    selectedCollection="all";favoritesOnly=false;productsTitle.textContent="Результаты поиска";
    const found=products.filter(p=>
  (p.name+" "+p.description+" "+(collections.find(c=>c.id===p.collection)?.name||"")).toLowerCase().includes(q)&&
  (activeColor==="all"||getProductColorGroup(p)===activeColor)
);
    productGrid.innerHTML=found.length?found.map(productCard).join(""):'<div class="empty-state">Ничего не найдено.</div>';bindProductCards();
  }else{productsTitle.textContent="Все коллекции";renderProducts();}
});
document.querySelector("#favoritesButton").addEventListener("click",()=>{
  favoritesOnly=!favoritesOnly;selectedCollection="all";productsTitle.textContent=favoritesOnly?"Избранное":"Все коллекции";
  renderCategories(searchInput.value);renderProducts();updateFavorites();
});
if(window.Telegram?.WebApp){window.Telegram.WebApp.ready();window.Telegram.WebApp.expand();}
renderCategories();renderProducts();updateFavorites();
// JUST VINYL SPLASH SCREEN
window.addEventListener("load", () => {
  const splash = document.getElementById("splashScreen");

  if (splash) {
    setTimeout(() => {
      splash.remove();
    }, 3200);
  }
});
