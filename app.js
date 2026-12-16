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
  finish:"Глянцевая",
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
  finish:"Глянцевая",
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
  finish:"Глянцевая",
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
  finish:"Глянцевая",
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
  finish:"Глянцевая",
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
  finish:"Глянцевая",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6531-3530-4436-b035-353161393835/12fe5874485c33b55620b24ac004997c.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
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
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-matte-olivie",
  collection:"carlas",
  name:"CARLAS Matte Olivie Green",
  type:"color",
  article:"CLS-TPUM5504D",
  color:"Olivie Green",
  finish:"Матовая",
  material:"TPU",
  image:"",
  description:"Цветная полиуретановая плёнка CARLAS с матовой поверхностью."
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
      alert("Не удалось отправить заявку. Попробуйте ещё раз.");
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
let selectedCollection="all", activeFilter="all", favorites=new Set(), favoritesOnly=false;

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

  return `<article class="product-card" data-id="${p.id}">
    <div class="product-visual finish-${p.type}">
      ${p.image
        ? `<img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">`
        : `<span class="visual-code">${c?.number || "00"} / ${p.type.toUpperCase()}</span>
           <span class="visual-wordmark">JV</span>
           <span class="visual-corner">MATERIAL
PREVIEW</span>`
      }
    </div>
    <div class="product-info">
      <small>${c?.name || "COLLECTION"}</small>
      <h3>${p.name}</h3>
      <p>${p.article ? "Артикул: "+p.article+" · " : ""}${p.type==="gloss"?"Глянец":p.type==="matte"?"Матовая":p.type==="color"?"Цветная":"Защитная"} <span>·</span> Подробнее ↗</p>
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


function renderProducts(){
  let list=products.filter(p=>(selectedCollection==="all"||p.collection===selectedCollection)&&(activeFilter==="all"||p.type===activeFilter)&&(!favoritesOnly||favorites.has(p.id)));
  productGrid.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state">Пока нет позиций для отображения. Добавим проверенный ассортимент и фотографии на следующем этапе.</div>';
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
  selectedCollection="all";activeFilter="all";favoritesOnly=false;productsTitle.textContent="Все коллекции";
  document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));
  renderCategories(searchInput.value);renderProducts();updateFavorites();
});
document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{
  activeFilter=btn.dataset.filter;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();
}));
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.toLowerCase().trim();renderCategories(q);
  if(q){
    selectedCollection="all";favoritesOnly=false;productsTitle.textContent="Результаты поиска";
    const found=products.filter(p=>(p.name+" "+p.description+" "+(collections.find(c=>c.id===p.collection)?.name||"")).toLowerCase().includes(q));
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
