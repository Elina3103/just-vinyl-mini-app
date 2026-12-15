const collections = [
  {id:"carlas",name:"Carlas",subtitle:"Цветной TPU",number:"01"},
  {id:"oversall",name:"Oversall",subtitle:"Цветной PPF",number:"02"},
  {id:"formula",name:"Formula PPF",subtitle:"Защитная плёнка",number:"03"},
  {id:"crystal",name:"Crystal",subtitle:"Прозрачный PPF",number:"04"},
  {id:"nar",name:"Nar",subtitle:"Защитные решения",number:"05"},
  {id:"nar-color",name:"Nar Color",subtitle:"Цветная коллекция",number:"06"},
  {id:"spectroll",name:"Spectroll",subtitle:"Защитный PPF",number:"07"}
];

// Стартовые демонстрационные позиции. Заменим их проверенными товарами и фотографиями из каталогов.
const products = [
  {id:"formula-gloss",collection:"formula",name:"Formula PPF Gloss",type:"gloss",description:"Глянцевая защитная полиуретановая плёнка. Характеристики и наличие уточняются."},
  {id:"formula-matte",collection:"formula",name:"Formula PPF Matte",type:"matte",description:"Матовая защитная полиуретановая плёнка. Характеристики и наличие уточняются."},
  {id:"crystal-gloss",collection:"crystal",name:"Crystal Gloss",type:"gloss",description:"Прозрачная глянцевая защитная плёнка. Характеристики уточняются по конкретной позиции."},
  {id:"spectroll-satin",collection:"spectroll",name:"Spectroll Satin",type:"matte",description:"Сатиновая защитная плёнка. Характеристики уточняются по конкретной позиции."},
  {id:"oversall-color",collection:"oversall",name:"Oversall Color PPF",type:"color",description:"Цветная полиуретановая плёнка. Доступные оттенки добавим из каталога."},
  {id:"carlas-color",collection:"carlas",name:"Carlas Color TPU",type:"color",description:"Цветная TPU-плёнка. Палитру добавим после сверки каталога."},
  {id:"nar-color",collection:"nar-color",name:"Nar Color",type:"color",description:"Цветная коллекция. Точные варианты добавим после проверки ассортимента."}
];

const categoryGrid=document.querySelector("#categoryGrid");
const productGrid=document.querySelector("#productGrid");
const searchInput=document.querySelector("#searchInput");
const productsTitle=document.querySelector("#productsTitle");
const dialog=document.querySelector("#productDialog");
let selectedCollection="all", activeFilter="all", favorites=new Set(), favoritesOnly=false;

function renderCategories(query=""){
  const q=query.toLowerCase().trim();
  const shown=collections.filter(c=>(c.name+" "+c.subtitle).toLowerCase().includes(q));
  categoryGrid.innerHTML=shown.map(c=>`<button class="category-card ${selectedCollection===c.id?"selected":""}" data-id="${c.id}"><span class="category-number">${c.number} / COLLECTION</span><strong>${c.name}</strong><small>${c.subtitle} ↗</small></button>`).join("");
  categoryGrid.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{selectedCollection=btn.dataset.id;favoritesOnly=false;productsTitle.textContent=collections.find(c=>c.id===selectedCollection).name;renderCategories(searchInput.value);renderProducts();document.querySelector("#productsSection").scrollIntoView({behavior:"smooth"});}));
}
function renderProducts(){
  let list=products.filter(p=>(selectedCollection==="all"||p.collection===selectedCollection)&&(activeFilter==="all"||p.type===activeFilter)&&(!favoritesOnly||favorites.has(p.id)));
  if(!list.length){productGrid.innerHTML='<div class="empty-state">Пока нет позиций для отображения. Добавим проверенный ассортимент и фотографии на следующем этапе.</div>';return;}
  productGrid.innerHTML=list.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-visual"><span>JUST VINYL</span></div><div class="product-info"><small>${collections.find(c=>c.id===p.collection)?.name||"COLLECTION"}</small><h3>${p.name}</h3><p>${p.type==="gloss"?"Глянец":p.type==="matte"?"Матовая":"Цветная"} · Подробнее ↗</p></div></article>`).join("");
  productGrid.querySelectorAll(".product-card").forEach(card=>card.addEventListener("click",()=>openProduct(products.find(p=>p.id===card.dataset.id))));
}
function openProduct(p){
  document.querySelector("#dialogCollection").textContent=collections.find(c=>c.id===p.collection)?.name||"JUST VINYL";
  document.querySelector("#dialogName").textContent=p.name;
  document.querySelector("#dialogDescription").textContent=p.description;
  dialog.showModal();
}
document.querySelector("#dialogClose").addEventListener("click",()=>dialog.close());
document.querySelector("#requestButton").addEventListener("click",()=>{const tg=window.Telegram?.WebApp;if(tg?.openTelegramLink){tg.showAlert("Подключим контакт менеджера на следующем этапе.");}else{alert("Контакт менеджера добавим на следующем этапе.");}});
document.querySelector("#showAllButton").addEventListener("click",()=>{selectedCollection="all";activeFilter="all";favoritesOnly=false;productsTitle.textContent="Все коллекции";document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));renderCategories(searchInput.value);renderProducts();});
document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();}));
searchInput.addEventListener("input",()=>{renderCategories(searchInput.value);const q=searchInput.value.toLowerCase().trim();if(q){selectedCollection="all";productsTitle.textContent="Результаты поиска";const found=products.filter(p=>(p.name+" "+p.description+" "+(collections.find(c=>c.id===p.collection)?.name||"")).toLowerCase().includes(q));productGrid.innerHTML=found.length?found.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-visual"><span>JUST VINYL</span></div><div class="product-info"><small>${collections.find(c=>c.id===p.collection)?.name}</small><h3>${p.name}</h3><p>Подробнее ↗</p></div></article>`).join(""):'<div class="empty-state">Ничего не найдено.</div>';productGrid.querySelectorAll(".product-card").forEach(card=>card.addEventListener("click",()=>openProduct(products.find(p=>p.id===card.dataset.id))));}else{productsTitle.textContent="Все коллекции";renderProducts();}});
document.querySelector("#favoritesButton").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;selectedCollection="all";productsTitle.textContent=favoritesOnly?"Избранное":"Все коллекции";renderCategories(searchInput.value);renderProducts();});
document.querySelector("#favoritesCount").textContent=favorites.size;
if(window.Telegram?.WebApp){window.Telegram.WebApp.ready();window.Telegram.WebApp.expand();}
renderCategories();renderProducts();
