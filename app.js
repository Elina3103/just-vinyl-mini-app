// ==================================================
// JUST VINYL — ГЛАВНЫЙ ФАЙЛ ПРИЛОЖЕНИЯ
// ==================================================
// ==================================================
// 1. КОЛЛЕКЦИИ И НАСТРОЙКИ КАТАЛОГА
// ==================================================
const collections = [
  {id:"carlas",name:"Carlas",subtitle:"Цветной TPU",number:"01",kind:"COLOR TPU",tone:"warm"},
  {id:"oversall",name:"Oversall",subtitle:"Цветной PPF",number:"02",kind:"COLOR PPF",tone:"blue"},
  {id:"formula",name:"Formula PPF",subtitle:"Защитная плёнка",number:"03",kind:"PAINT PROTECTION",tone:"silver"},
  {id:"crystal",name:"Crystal",subtitle:"Прозрачный PPF",number:"04",kind:"CLEAR PPF",tone:"ice"},
  {id:"nar",name:"Nar",subtitle:"Защитные решения",number:"05",kind:"PROTECTION",tone:"dark"},
  {id:"nar-color",name:"Nar Color",subtitle:"Цветная коллекция",number:"06",kind:"COLOR SERIES",tone:"red"},
  {id:"spectroll",name:"Spectroll",subtitle:"PPF · Оптика · Тонировка",number:"07",kind:"AUTOMOTIVE FILMS",tone:"violet"}
];

// Демонстрационные позиции. Перед публикацией ассортимент и характеристики нужно сверить с каталогами поставщиков.
let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("justVinylCart") || "[]"
  );

  cart = Array.isArray(savedCart)
    ? savedCart.map(item => ({
        ...item,
        productId: item.productId || item.id,
        quantity: Number(item.quantity) || 1
      }))
    : [];
} catch (error) {
  cart = [];
}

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
    const productId = item.productId || item.id;
    const product = products.find(p => p.id === productId);

    if(!product) return "";

    const variant = item.variantIndex !== null &&
                    item.variantIndex !== undefined
      ? product.variants?.[item.variantIndex]
      : null;

    const article = variant?.article || product.article;
    const format = variant?.label || "";
    const price = variant?.price;

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${product.name}</strong>
          ${format ? `<span>Формат: ${format}</span>` : ""}
          <span>${article ? "Артикул: " + article : "JUST VINYL"}</span>
          ${price !== undefined
            ? `<span>Цена: ${price.toLocaleString("ru-RU")} ₽</span>`
            : ""}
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

  const totalPrice = cart.reduce((sum, item) => {
  const productId = item.productId || item.id;
  const product = products.find(p => p.id === productId);

  if (!product) return sum;

  const variant = item.variantIndex !== null &&
                  item.variantIndex !== undefined
    ? product.variants?.[item.variantIndex]
    : null;

  return sum + (variant?.price || 0) * item.quantity;
}, 0);

cartTotal.textContent = totalPrice.toLocaleString("ru-RU") + " ₽";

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
// ==================================================
// 2. КАТАЛОГ ТОВАРОВ
// ==================================================
// 2.1. ТОВАРЫ SPECTROLL
const spectrollProducts = [
  {
    id: "spectroll-ppf4",
    collection: "spectroll",
    name: "Spectroll PPF 4",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "195 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2023/12/xspectroll-ppf-4.webp.pagespeed.ic.v0IuFozo8B.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z31669",
        price: 4400
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z81579",
        price: 55800
      }
    ]
  },
  {
  id: "spectroll-hl35-06",
  collection: "spectroll",
  name: "Spectroll HL 35 0,6м",
  type: "gloss",
  spectrollType: "optics",
  materialGroup: "polyurethane",
  finishGroup: "gloss",
  colorGroup: "transparent",
  width: "0.6",
  vlt: "",
  material: "Полиуретан (TPU)",
  color: "Прозрачный",
  finish: "Глянец",
  thickness: "",
  roll: "0,6 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2022/06/xhl-35.webp.pagespeed.ic.OV2FppUXy7.webp",
  description: "Полиуретановая антигравийная плёнка Spectroll HL 35 для защиты автомобильной оптики.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z73925",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон",
      article: "Z56163",
      price: 43000
    }
  ]
},
  {
  id: "spectroll-hl35-03",
  collection: "spectroll",
  name: "Spectroll HL 35 0,3м",
  type: "gloss",
  spectrollType: "optics",
  materialGroup: "polyurethane",
  finishGroup: "gloss",
  colorGroup: "transparent",
  width: "0.3",
  vlt: "",
  material: "Полиуретан (TPU)",
  color: "Прозрачный",
  finish: "Глянец",
  thickness: "",
  roll: "0,3 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2022/06/xhl-35.webp.pagespeed.ic.OV2FppUXy7.webp",
  description: "Полиуретановая антигравийная плёнка Spectroll HL 35 для защиты автомобильной оптики.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z73925",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон",
      article: "Z56163",
      price: 43000
    }
  ]
},
 {
  id: "spectroll-hl50",
  collection: "spectroll",
  name: "Spectroll HL 50",
  type: "gloss",
  spectrollType: "optics",
  materialGroup: "polyurethane",
  finishGroup: "gloss",
  colorGroup: "transparent",
  width: "0.3",
  vlt: "",
  material: "Полиуретан (TPU)",
  color: "Прозрачный",
  finish: "Глянец",
  thickness: "",
  roll: "0,3 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2022/06/xhl-50-600x600.webp.pagespeed.ic.kJLKWSO2Su.webp",
  description: "Полиуретановая антигравийная плёнка Spectroll HL 50 для защиты автомобильной оптики.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z73925",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон",
      article: "Z56163",
      price: 43000
    }
  ]
},
  {
    id: "spectroll-ppf-pro+",
    collection: "spectroll",
    name: "Spectroll PPF Pro+",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "195 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2023/01/2af83707-ca9b-4948-9389-c3d325d0ac19.png",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "Z54873",
        price: 53700
      }
    ]
  },
  {
    id: "spectroll-TPU-s",
    collection: "spectroll",
    name: "Spectroll TPU-S 180мкм",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "180 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2026/11/x3dd90570-f632-448b-80cc-7854bb291653_1-600x600.webp.pagespeed.ic.Y-X2QlaM4J.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "J16579",
        price: 37000
      }
    ]
  },
   {
    id: "spectroll-TPU-s",
    collection: "spectroll",
    name: "Spectroll TPU-S 210мкм",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "210 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2026/11/x3dd90570-f632-448b-80cc-7854bb291653_1-600x600.webp.pagespeed.ic.Y-X2QlaM4J.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "J16579",
        price: 37000
      }
    ]
  },
   {
    id: "spectroll-ppf-black",
    collection: "spectroll",
    name: "Spectroll PPF Black",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Черный",
    finish: "Глянец",
    thickness: "185 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/09/xblack.webp.pagespeed.ic.-usz5eX2hr.webp",
    description: "Черная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z39595",
        price: 4000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z32481",
        price: 52000
      }
    ]
  },
   {
    id: "spectroll-ppf-matte",
    collection: "spectroll",
    name: "Spectroll PPF Matte",
    type: "matte",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "matte",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Мат",
    thickness: "185 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2022/03/xmatte.webp.pagespeed.ic.qYMa3TdboF.webp",
    description: "Прозрачная матовая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z95334",
        price: 4000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z98386",
        price: 45000
      }
    ]
  },
   {
    id: "spectroll-ppf-satin",
    collection: "spectroll",
    name: "Spectroll PPF Satin",
    type: "satin",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "satin",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Сатин",
    thickness: "185 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2026/11/%D0%91%D0%B5%D0%B7-%D0%BD%D0%B0%D0%B7%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-2-600x600.jpg",
    description: "Прозрачная сатиновая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "J62392",
        price: 4000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "J26424",
        price: 45000
      }
    ]
  },
   {
    id: "spectroll-ppf-premium",
    collection: "spectroll",
    name: "Spectroll PPF Premium 210мкм",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "210 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/08/xpremium-600x600.webp.pagespeed.ic.nGVhTvOAR-.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z55227",
        price: 5000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z55227",
        price: 68000
      }
    ]
  },
  {
    id: "spectroll-ppf-premium235",
    collection: "spectroll",
    name: "Spectroll PPF Premium 235мкм",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "235 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/08/xpremium-600x600.webp.pagespeed.ic.nGVhTvOAR-.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "Z56184",
        price: 73000
      }
    ]
  },
  {
    id: "spectroll-ppf-premium-matte",
    collection: "spectroll",
    name: "Spectroll PPF Premium Matte",
    type: "matte",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "matte",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Мат",
    thickness: "210 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/08/xpremium-600x600.webp.pagespeed.ic.nGVhTvOAR-.webp",
    description: "Прозрачная матовая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z95868",
        price: 5200
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z21446",
        price: 70000
      }
    ]
  },
   {
    id: "spectroll-ppf-x",
    collection: "spectroll",
    name: "Spectroll PPF Premium 210мкм",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "185 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-ppf-X-600x600.webp.pagespeed.ic.uQJiLTI6rq.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "Z91843",
        price: 54800
      }
    ]
  },
  {
    id: "spectroll-ppf-e15",
    collection: "spectroll",
    name: "Spectroll PPF E15",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "polyurethane",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Полиуретан (TPU)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "185 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/08/xpremium-600x600.webp.pagespeed.ic.nGVhTvOAR-.webp",
    description: "Прозрачная глянцевая полиуретановая антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "roll",
        label: "Рулон",
        article: "Z55227",
        price: 68000
      }
    ]
  },
   {
    id: "spectroll-tph",
    collection: "spectroll",
    name: "Spectroll TPH",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "tph",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Гибрид (TPH)",
    color: "Прозрачный",
    finish: "Глянец",
    thickness: "180 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2021/09/xTPH1-600x600.webp.pagespeed.ic.VtssxmwBOm.webp",
    description: "Прозрачная глянцевая гибридная антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z54674",
        price: 2000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z12937",
        price: 23000
      }
    ]
  },
   {
    id: "spectroll-tph-black",
    collection: "spectroll",
    name: "Spectroll TPH Black",
    type: "gloss",
    spectrollType: "body",
    materialGroup: "tph",
    finishGroup: "gloss",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Гибрид (TPH)",
    color: "Черный",
    finish: "Глянец",
    thickness: "180 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xspectroll-tph-black-600x600.webp.pagespeed.ic.27mmMNbRgu.webp",
    description: "Черная глянцевая гибридная антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z52727",
        price: 2200
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z11968",
        price: 23000
      }
    ]
  },
   {
    id: "spectroll-tph-matte",
    collection: "spectroll",
    name: "Spectroll TPH Matte",
    type: "matte",
    spectrollType: "body",
    materialGroup: "tph",
    finishGroup: "matte",
    colorGroup: "transparent",
    width: "1.52",
    vlt: "",
    material: "Гибрид (TPH)",
    color: "Прозрачный",
    finish: "Мат",
    thickness: "180 микрон",
    roll: "1,52 × 15 м",
    image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-PPF-TPH-MATTE1-600x600.webp.pagespeed.ic.7vYXu3UbZd.webp",
    description: "Прозрачная матовая гибридная антигравийная плёнка Spectroll для защиты кузова.",
    variants: [
      {
        format: "cut",
        label: "Отрез",
        article: "Z67889",
        price: 2000
      },
      {
        format: "roll",
        label: "Рулон",
        article: "Z67889",
        price: 23000
      }
    ]
  },
{
  id: "spectroll-hrs-05",
  collection: "spectroll",
  name: "Spectroll HRS 05 CHARCOAL",
  type: "tinting",
  spectrollType: "tinting",
  materialGroup: "metallized",
  finishGroup: "tinting",
  colorGroup: "charcoal",
  width: "1.52",
  vlt: 6,
  material: "Металлизированная плёнка",
  color: "Charcoal",
  finish: "Тонировочная",
  thickness: "",
  roll: "1,52 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-HRS-5-CHARCOAL.webp.pagespeed.ic.pt137sx5Jp.webp",
  description: "Металлизированная тонировочная плёнка Spectroll HRS с угольным оттенком. Светопропускание 6%. Гарантия 5 лет.",
  variants: [
    {
      format: "roll",
      label: "Рулон 1,52 × 30 м",
      article: "Z61138",
      price: 10500
    }
  ]
},
{
  id: "spectroll-hrs-15",
  collection: "spectroll",
  name: "Spectroll HRS 15 CHARCOAL",
  type: "tinting",
  spectrollType: "tinting",
  materialGroup: "metallized",
  finishGroup: "tinting",
  colorGroup: "charcoal",
  width: "1.52",
  vlt: 12,
  material: "Металлизированная плёнка",
  color: "Charcoal",
  finish: "Тонировочная",
  thickness: "",
  roll: "1,52 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-HRS-15-CHARCOAL.webp.pagespeed.ic.9H7ff0yt6_.webp",
  description: "Металлизированная тонировочная плёнка Spectroll HRS с угольным оттенком. Светопропускание 12%. Гарантия 5 лет.",
  variants: [
    {
      format: "roll",
      label: "Рулон 1,52 × 30 м",
      article: "Z66327",
      price: 10500
    }
  ]
},
{
  id: "spectroll-hrs-35",
  collection: "spectroll",
  name: "Spectroll HRS 35 CHARCOAL",
  type: "tinting",
  spectrollType: "tinting",
  materialGroup: "metallized",
  finishGroup: "tinting",
  colorGroup: "charcoal",
  width: "1.52",
  vlt: 36,
  material: "Металлизированная плёнка",
  color: "Charcoal",
  finish: "Тонировочная",
  thickness: "",
  roll: "1,52 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-HRS-35-CHARCOAL-600x600.webp.pagespeed.ic.ey2sXyKx05.webp",
  description: "Металлизированная тонировочная плёнка Spectroll HRS с угольным оттенком. Светопропускание 36%. Гарантия 5 лет.",
  variants: [
    {
      format: "roll",
      label: "Рулон 1,52 × 30 м",
      article: "Z74833",
      price: 10500
    }
  ]
},
{
  id: "spectroll-hrs-70",
  collection: "spectroll",
  name: "Spectroll HRS 70 CHARCOAL",
  type: "tinting",
  spectrollType: "tinting",
  materialGroup: "metallized",
  finishGroup: "tinting",
  colorGroup: "charcoal",
  width: "1.52",
  vlt: 70,
  material: "Металлизированная плёнка",
  color: "Charcoal",
  finish: "Тонировочная",
  thickness: "",
  roll: "1,52 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSpectroll-HRS-70-CHARCOAL-600x600.webp.pagespeed.ic.RpPz8CEvr-.webp",
  description: "Металлизированная тонировочная плёнка Spectroll HRS с угольным оттенком. Светопропускание 70%. Гарантия 5 лет.",
  variants: [
    {
      format: "roll",
      label: "Рулон 1,52 × 30 м",
      article: "Z79444",
      price: 10500
    }
  ]
},
{
  id: "spectroll-ceramica-5",
  collection: "spectroll",
  name: "SPACE BLACK CERAMICA 5 BLACK",
  type: "tinting",
  spectrollType: "ceramic",
  materialGroup: "ceramic",
  finishGroup: "tinting",
  colorGroup: "black",
  width: "1.52",
  vlt: 5,
  material: "Керамическая плёнка",
  color: "Black",
  finish: "Тонировочная",
  thickness: "",
  roll: "",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSPACE-BLACK-BLACK.webp.pagespeed.ic.M4rbVu_Vo_.webp",
  description: "Керамическая автомобильная тонировочная плёнка Spectroll SPACE BLACK CERAMICA. Светопропускание 5%.",
  variants: [
    {
      format: "roll",
      label: "Рулон",
      article: "Z77757",
      price: 16000
    }
  ]
},
{
  id: "spectroll-ceramica-15",
  collection: "spectroll",
  name: "SPACE BLACK CERAMICA 15 BLACK",
  type: "tinting",
  spectrollType: "ceramic",
  materialGroup: "ceramic",
  finishGroup: "tinting",
  colorGroup: "black",
  width: "1.52",
  vlt: 15,
  material: "Керамическая плёнка",
  color: "Black",
  finish: "Тонировочная",
  thickness: "",
  roll: "",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSPACE-BLACK-BLACK.webp.pagespeed.ic.M4rbVu_Vo_.webp",
  description: "Керамическая автомобильная тонировочная плёнка Spectroll SPACE BLACK CERAMICA. Светопропускание 15%.",
  variants: [
    {
      format: "roll",
      label: "Рулон",
      article: "Z77482",
      price: 16000
    }
  ]
},
{
  id: "spectroll-ceramica-35",
  collection: "spectroll",
  name: "SPACE BLACK CERAMICA 35 BLACK",
  type: "tinting",
  spectrollType: "ceramic",
  materialGroup: "ceramic",
  finishGroup: "tinting",
  colorGroup: "black",
  width: "1.52",
  vlt: 35,
  material: "Керамическая плёнка",
  color: "Black",
  finish: "Тонировочная",
  thickness: "",
  roll: "",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/xSPACE-BLACK-BLACK.webp.pagespeed.ic.M4rbVu_Vo_.webp",
  description: "Керамическая автомобильная тонировочная плёнка Spectroll SPACE BLACK CERAMICA. Светопропускание 35%.",
  variants: [
    {
      format: "roll",
      label: "Рулон",
      article: "Z49451",
      price: 16000
    }
  ]
},
{
  id: "spectroll-windshield",
  collection: "spectroll",
  name: "Spectroll WINDSHIELD PET",
  type: "windshield",
  spectrollType: "windshield",
  materialGroup: "pet",
  finishGroup: "windshield",
  colorGroup: "transparent",
  width: "1.22",
  vlt: "",
  material: "Многослойная защитная плёнка",
  color: "Прозрачный",
  finish: "Защита лобового стекла",
  thickness: "112 микрон",
  roll: "1,22 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2023/01/Spectroll-Windshield-%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%BB%D0%BE%D0%B1%D0%BE%D0%B2%D0%BE%D0%B3%D0%BE-%D1%81%D1%82%D0%B5%D0%BA%D0%BB%D0%B0.webp",
  description: "Защитная плёнка Spectroll для лобового стекла. Гидрофобная поверхность, UVR 99%, защита от сколов, песка и царапин.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z69647",
      price: 4000
    },
    {
      format: "roll",
      label: "Рулон 1,22 × 30 м",
      article: "Z97128",
      price: 110000
    }
  ]
},
{
  id: "spectroll-windshield-epu",
  collection: "spectroll",
  name: "Spectroll WINDSHIELD EPU (полик)",
  type: "windshield",
  spectrollType: "windshield",
  materialGroup: "epu",
  finishGroup: "windshield",
  colorGroup: "transparent",
  width: "1.22",
  vlt: "",
  material: "Многослойная защитная плёнка",
  color: "Прозрачный",
  finish: "Защита лобового стекла",
  thickness: "195 микрон",
  roll: "1,22 × 30 м",
  image: "https://just-vinyl.ru/wp-content/uploads/2026/11/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%BD%D0%B0%D1%8F-%D0%BF%D0%BE%D0%BB%D0%B8%D1%83%D1%80%D0%B5%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0%D1%8F-%D0%BF%D0%BB%D0%B5%D0%BD%D0%BA%D0%B0-Spectroll-Windshield-TPU-%D1%82%D0%BE%D0%BB%D1%89%D0%B8%D0%BD%D0%B0-195-%D0%BC%D0%B8%D0%BA%D1%80%D0%BE%D0%BD-%D1%80%D0%BE%D0%BB%D0%B8%D0%BA.webp",
  description: "Защитная плёнка Spectroll для лобового стекла. Гидрофобная поверхность, UVR 99%, защита от сколов, песка и царапин.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "J89849",
      price: 6500
    },
    {
      format: "roll",
      label: "Рулон 1,22 × 30 м",
      article: "J96264",
      price: 90000
    }
  ]
}
];
// 2.2. ОСТАЛЬНЫЕ КОЛЛЕКЦИИ
const products = [
  // ------------------------------------------
// 2.2.1. FORMULA PPF
// ------------------------------------------
  {
  id: "formula-gloss",
  collection: "formula",
  name: "Formula PPF Gloss 195мкм",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "195 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2024/03/xFormulaPPF.webp.pagespeed.ic.EWnXZVn0b1.webp",
  description: "Прозрачная глянцевая антигравийная полиуретановая плёнка Formula PPF.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z57562-1",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "Z57562",
      price: 38000
    }
  ]
},
  {
  id: "formula-gloss-plus",
  collection: "formula",
  name: "Formula PPF Gloss+",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "195 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2024/03/xFormulaPPF.webp.pagespeed.ic.EWnXZVn0b1.webp",
  description: "Универсальная глянцевая антигравийная плёнка с моментальным самовосстановлением царапин, гидрофобным эффектом и защитой лакокрасочного покрытия.",
  variants: [
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "J64966",
      price: 37900
    }
  ]
},
{
  id: "formula-gloss-hardy",
  collection: "formula",
  name: "Formula PPF Gloss Hardy 170мкм",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "170 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2025/12/x34127cec-0a42-4bb0-a2b0-8eec6c522233-fotor-bg-remover-20240429133513-qnf4gid5u1ljibmpm5awjdbf6z9z26chgqpe4rq4t8.png.pagespeed.ic.VItERBfqjB.webp",
  description: "Глянцевая антигравийная плёнка Formula PPF Hardy с твёрдым защитным Top Coat. Подходит для защиты светлых автомобилей, обладает устойчивостью к загрязнениям и пожелтению.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "J15759-1",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "J15759",
      price: 31900
    }
  ]
},
{
  id: "formula-gloss-zx",
  collection: "formula",
  name: "Formula PPF Gloss ZX",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "195 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2025/12/ximage-2b77861a-1b33-4306-9148-91b431268052-1-600x800.jpg.pagespeed.ic.O6c4JcGPjD.webp",
  description: "Прозрачная глянцевая антигравийная плёнка Formula PPF Gloss ZX с мягким Top Coat, гидрофобным эффектом и моментальным самовосстановлением царапин.",
  variants: [
    {
      format: "roll",
      label: "Рулон",
      article: "J37613",
      price: 33000
    },
  ]
},
  {
  id: "formula-gloss-zx+",
  collection: "formula",
  name: "Formula PPF Gloss ZX+",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "195 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2026/11/x5a0de89a-3efe-40f4-9f7f-d77ad20fefdc-600x600.png.pagespeed.ic.LaWRezw3x0.webp",
  description: "Прозрачная глянцевая антигравийная плёнка Formula PPF Gloss ZX со средним Top Coat, гидрофобным эффектом и моментальным самовосстановлением царапин.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "J96225-1",
      price: 2000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "Z96225",
      price: 25000
    },
  ]
},
{
  id: "formula-hardy190",
  collection: "formula",
  name: "Formula PPF HARDY 190мкм",
  type: "gloss",
  article: "",
  color: "Прозрачная",
  finish: "Глянец",
  thickness: "190 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2024/03/xFormulaPPF.webp.pagespeed.ic.EWnXZVn0b1.webp",
  description: "Глянцевая антигравийная плёнка с твёрдым защитным Top Coat. Устойчива к загрязнениям и пожелтению. Самовосстановление царапин происходит под воздействием тепла.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "Z81869-1",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "Z81869",
      price: 37900
    }
  ]
},
{
  id: "formula-matte",
  collection: "formula",
  name: "Formula PPF MATTE",
  type: "matte",
  article: "",
  color: "Прозрачная",
  finish: "Мат",
  thickness: "170 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2024/03/xFormulaPPF.webp.pagespeed.ic.EWnXZVn0b1.webp",
  description: "Матовая антигравийная полиуретановая плёнка с твёрдым защитным Top Coat. Обладает гидрофобным эффектом, защищает от сколов и царапин. Самовосстановление повреждений происходит под воздействием тепла.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "J25146-1",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "J25146",
      price: 38000
    }
  ]
},
{
  id: "formula-satin-zx",
  collection: "formula",
  name: "Formula PPF Satin ZX",
  type: "satin",
  article: "",
  color: "Прозрачная",
  finish: "Сатин",
  thickness: "170 микрон",
  roll: "1,524 × 15 м",
  material: "Полиуретан TPU",
  image: "https://just-vinyl.ru/wp-content/uploads/2024/03/xFormulaPPF.webp.pagespeed.ic.EWnXZVn0b1.webp",
  description: "Прозрачная сатиновая антигравийная плёнка Formula PPF с гидрофобным эффектом, самовосстанавливающимся покрытием и средним Top Coat. Придаёт кузову благородный шелковистый вид.",
  variants: [
    {
      format: "cut",
      label: "Отрез",
      article: "J69227-1",
      price: 3000
    },
    {
      format: "roll",
      label: "Рулон 1,524 × 15 м",
      article: "J69227",
      price: 32000
    }
  ]
},
// ------------------------------------------
// 2.2.2. CRYSTAL
// ------------------------------------------
{
  id:"crystal-210",
  collection:"crystal",
  name:"Crystal PPF 210мкм",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"217 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Антигравийная плёнка с мягким Top Coat.",
  variants:[
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z74675",price:60000}
  ]
},
{
  id:"crystal-matte",
  collection:"crystal",
  name:"Crystal Matte",
  type:"matte",
  article:"",
  color:"Прозрачная",
  finish:"Мат",
  thickness:"190 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Матовая антигравийная полиуретановая плёнка.",
  variants:[
    {format:"cut",label:"Отрез",article:"Z76225",price:4000},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z42998",price:59000}
  ]
},
{
  id:"crystal-pro",
  collection:"crystal",
  name:"Crystal Pro",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"197 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Антигравийная плёнка со средним верхним слоем.",
  variants:[
    {format:"cut",label:"Отрез",article:"Z26384",price:3300},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z23142",price:51000}
  ]
},
{
  id:"crystal-pro-v2",
  collection:"crystal",
  name:"Crystal Pro V2",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"197 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Обновлённая версия антигравийной плёнки Crystal Pro.",
  variants:[
    {format:"cut",label:"Отрез",article:"Z26384-1",price:3500},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z23142-1",price:51000}
  ]
},
{
  id:"crystal-soft",
  collection:"crystal",
  name:"Crystal Soft",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"190 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Антигравийная плёнка со средним верхним слоем.",
  variants:[
    {format:"cut",label:"Отрез",article:"J93169",price:3500},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"J52441",price:35900}
  ]
},
{
  id:"crystal-solid-gloss",
  collection:"crystal",
  name:"Crystal Solid Gloss",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Глянцевая антигравийная плёнка с твёрдым верхним слоем.",
  variants:[
    {format:"cut",label:"Отрез",article:"Z59769",price:3800},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z88452",price:54000}
  ]
},
{
  id:"crystal-ultra-gloss",
  collection:"crystal",
  name:"Crystal Ultra Gloss",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"190 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Антигравийная плёнка с мягким верхним слоем.",
  variants:[
    {format:"cut",label:"Отрез",article:"Z69451",price:3800},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"Z42457",price:58000}
  ]
},
{
  id:"crystal-ultra-gloss-v2",
  collection:"crystal",
  name:"Crystal Ultra Gloss V2",
  type:"gloss",
  article:"",
  color:"Прозрачная",
  finish:"Глянец",
  thickness:"190 мкм",
  roll:"1.52 × 15 м",
  material:"PPF",
  image:"https://maxkon.ru/wp-content/uploads/2025/02/Crystal-Pro-и-Matt.jpg",
  description:"Обновлённая версия антигравийной плёнки Ultra Gloss.",
  variants:[
    {format:"cut",label:"Отрез",article:"J63863",price:4000},
    {format:"roll",label:"Рулон 1.52 × 15 м",article:"J98374",price:54000}
  ]
},
  ...spectrollProducts,
  // ------------------------------------------
// 2.2.3. OVERSALL
// ------------------------------------------
  // OVERSALL — первые 20 позиций каталога Vinyl Plus
  {
    id:"oversall-tpu1001",
    collection:"oversall",
    name:"OVERSALL TPU1001 Crystal White",
    type:"gloss",
    article:"TPU1001",
    color:"White",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9783-600x600.webp",
    description:"Цветной полиуретан OVERSALL Crystal White. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1002",
    collection:"oversall",
    name:"OVERSALL TPU1002 Oolong Tea Powder Pink",
    type:"gloss",
    article:"TPU1002",
    color:"Pink",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9780-600x600.webp",
    description:"Цветной полиуретан OVERSALL Oolong Tea Powder Pink. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1003",
    collection:"oversall",
    name:"OVERSALL TPU1003 Beetroot Purple",
    type:"gloss",
    article:"TPU1003",
    color:"Pink",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu1003-2-600x600.jpg",
    description:"Цветной полиуретан OVERSALL Beetroot Purple. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1004",
    collection:"oversall",
    name:"OVERSALL TPU1004 Ferrari Red",
    type:"gloss",
    article:"TPU1004",
    color:"Red",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu1004-10-600x600.jpg",
    description:"Цветной полиуретан OVERSALL Ferrari Red. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1005",
    collection:"oversall",
    name:"OVERSALL TPU1005 Chalkn Gray",
    type:"gloss",
    article:"TPU1005",
    color:"Gray",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9808-600x600.webp",
    description:"Цветной полиуретан OVERSALL Chalkn Gray. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1006",
    collection:"oversall",
    name:"OVERSALL TPU1006 Emerald Stone Green",
    type:"gloss",
    article:"TPU1006",
    color:"Green",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9548-600x600.webp",
    description:"Цветной полиуретан OVERSALL Emerald Stone Green. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1007",
    collection:"oversall",
    name:"OVERSALL TPU1007 GT Silver",
    type:"gloss",
    article:"TPU1007",
    color:"Silver",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9530-600x600.webp",
    description:"Цветной полиуретан OVERSALL GT Silver. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1008",
    collection:"oversall",
    name:"OVERSALL TPU1008 Milan Gold",
    type:"gloss",
    article:"TPU1008",
    color:"Gold",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9624-600x600.webp",
    description:"Цветной полиуретан OVERSALL Milan Gold. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1009",
    collection:"oversall",
    name:"OVERSALL TPU1009 Mclaren Orange",
    type:"gloss",
    article:"TPU1009",
    color:"Orange",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu1009-3-150x150.jpg",
    description:"Цветной полиуретан OVERSALL Mclaren Orange. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1010",
    collection:"oversall",
    name:"OVERSALL TPU1010 Tanzanite Blue",
    type:"gloss",
    article:"TPU1010",
    color:"Blue",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu1010-3-768x1024.jpg",
    description:"Цветной полиуретан OVERSALL Tanzanite Blue. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1011",
    collection:"oversall",
    name:"OVERSALL TPU1011 Red Dimond",
    type:"gloss",
    article:"TPU1011",
    color:"Red",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"",
    description:"Цветной полиуретан OVERSALL Red Dimond. Глянцевая поверхность с шиммером."
  },
  {
    id:"oversall-tpu1013",
    collection:"oversall",
    name:"OVERSALL TPU1013 Green Dimond",
    type:"gloss",
    article:"TPU1013",
    color:"White",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/1013-600x581.jpg",
    description:"Цветной полиуретан OVERSALL Green Dimond. Глянцевая поверхность с шиммером."
  },
  {
    id:"oversall-tpu1015",
    collection:"oversall",
    name:"OVERSALL TPU1015 White to Purple",
    type:"gloss",
    article:"TPU1015",
    color:"White",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9527-600x600.webp",
    description:"Цветной полиуретан OVERSALL White to Purple. Глянцевая поверхность с шиммером."
  },
  {
    id:"oversall-tpu1016",
    collection:"oversall",
    name:"OVERSALL TPU1016 Dimond White Pink",
    type:"gloss",
    article:"TPU1016",
    color:"White",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9574-600x600.webp",
    description:"Цветной полиуретан OVERSALL Dimond White Pink. Глянцевая поверхность с шиммером."
  },
  {
    id:"oversall-tpu1017",
    collection:"oversall",
    name:"OVERSALL TPU1017 Dimond White Blue",
    type:"gloss",
    article:"TPU1017",
    color:"White",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9655-1-600x600.webp",
    description:"Цветной полиуретан OVERSALL Dimond White Blue. Глянцевая поверхность с шиммером."
  },
  {
    id:"oversall-tpu1018",
    collection:"oversall",
    name:"OVERSALL TPU1018 Bright Moon White",
    type:"gloss",
    article:"TPU1018",
    color:"White",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/1018-600x525.jpg",
    description:"Цветной полиуретан OVERSALL Bright Moon White. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1019",
    collection:"oversall",
    name:"OVERSALL TPU1019 White to Gold",
    type:"gloss",
    article:"TPU1019",
    color:"White",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9571-600x600.webp",
    description:"Цветной полиуретан OVERSALL White to Gold. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1021",
    collection:"oversall",
    name:"OVERSALL TPU1021 Gloss Colorful Dawning White",
    type:"gloss",
    article:"TPU1021",
    color:"White",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9760-600x600.webp",
    description:"Цветной полиуретан OVERSALL Gloss Colorful Dawning White. Глянцевая поверхность."
  },
  {
    id:"oversall-tpu1022",
    collection:"oversall",
    name:"OVERSALL TPU1022 White Blue",
    type:"gloss",
    article:"TPU1022",
    color:"White",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"diamond",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9570-1-600x600.webp",
    description:"Цветной полиуретан OVERSALL White Blue. Глянцевая металлическая поверхность."
  },
  {
    id:"oversall-tpu1023",
    collection:"oversall",
    name:"OVERSALL TPU1023 Romantic Pink",
    type:"gloss",
    article:"TPU1023",
    color:"Pink",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9781-600x600.webp",
    description:"Цветной полиуретан OVERSALL Romantic Pink. Глянцевая поверхность."
  },
    // OVERSALL — партия 2
  {
    id:"oversall-tpu2001",
    collection:"oversall",
    name:"OVERSALL AMG Mountain Gray",
    type:"matte",
    article:"TPU2001",
    color:"Gray",
    finish:"Мат, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu2001-1-742x1024.jpg",
    description:"Матовая полиуретановая плёнка OVERSALL AMG Mountain Gray с металлическим эффектом."
  },
  {
    id:"oversall-tpu2002",
    collection:"oversall",
    name:"OVERSALL Metallic Midnight Purple",
    type:"gloss",
    article:"TPU2002",
    color:"Purple",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9810-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Metallic Midnight Purple."
  },
  {
    id:"oversall-tpu2003",
    collection:"oversall",
    name:"OVERSALL Liquid Metallic Dracaena Red",
    type:"gloss",
    article:"TPU2003",
    color:"Red",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"liquid-metallic",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu2003-2-600x600.jpg",
    description:"Глянцевая плёнка OVERSALL Liquid Metallic Dracaena Red."
  },
  {
    id:"oversall-tpu2004",
    collection:"oversall",
    name:"OVERSALL Liquid Metallic Silver",
    type:"gloss",
    article:"TPU2004",
    color:"Gray",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"liquid-metallic",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9551-600x600.webp",
    description:"Глянцевая плёнка OVERSALL Liquid Metallic Silver."
  },
  {
    id:"oversall-tpu2005",
    collection:"oversall",
    name:"OVERSALL Cuban Sand Color",
    type:"gloss",
    article:"TPU2005",
    color:"Beige",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9785-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Cuban Sand Color."
  },
  {
    id:"oversall-tpu2006",
    collection:"oversall",
    name:"OVERSALL Mist Grayish Purple",
    type:"gloss",
    article:"TPU2006",
    color:"Purple",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9779-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Mist Grayish Purple."
  },
  {
    id:"oversall-tpu2007",
    collection:"oversall",
    name:"OVERSALL Lavender Purple",
    type:"gloss",
    article:"TPU2007",
    color:"Purple",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9797-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Lavender Purple."
  },
  {
    id:"oversall-tpu2008",
    collection:"oversall",
    name:"OVERSALL Khaki Green",
    type:"gloss",
    article:"TPU2008",
    color:"Green",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9502-2-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Khaki Green."
  },
  {
    id:"oversall-tpu2009",
    collection:"oversall",
    name:"OVERSALL Sky Blue",
    type:"gloss",
    article:"TPU2009",
    color:"Blue",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu2009-3-768x410.jpg",
    description:"Глянцевая полиуретановая плёнка OVERSALL Sky Blue."
  },
  {
    id:"oversall-tpu2010",
    collection:"oversall",
    name:"OVERSALL Autumn Blue",
    type:"gloss",
    article:"TPU2010",
    color:"Gray",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9792-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Autumn Blue."
  },
  {
    id:"oversall-tpu2011",
    collection:"oversall",
    name:"OVERSALL Cement Gray",
    type:"gloss",
    article:"TPU2011",
    color:"Gray",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9793-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Cement Gray."
  },
  {
    id:"oversall-tpu2012",
    collection:"oversall",
    name:"OVERSALL Han Jade White",
    type:"gloss",
    article:"TPU2012",
    color:"White",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9572-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Han Jade White. ПОД ЗАКАЗ"
  },
  {
    id:"oversall-tpu2013",
    collection:"oversall",
    name:"OVERSALL Blue Charm Gold",
    type:"gloss",
    article:"TPU2013",
    color:"Gold",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9595-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Blue Charm Gold."
  },
  {
    id:"oversall-tpu2014",
    collection:"oversall",
    name:"OVERSALL Moonlight Jade Purple",
    type:"gloss",
    article:"TPU2014",
    color:"Silver",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9522-2-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Moonlight Jade Purple."
  },
  {
    id:"oversall-tpu2015",
    collection:"oversall",
    name:"OVERSALL Razer White",
    type:"gloss",
    article:"TPU2015",
    color:"White",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9597-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Razer White с шиммером."
  },
  {
    id:"oversall-tpu2016",
    collection:"oversall",
    name:"OVERSALL Flame Copper Brown",
    type:"gloss",
    article:"TPU2016",
    color:"Orange",
    finish:"Глянец",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"",
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9492-3-600x600.webp",
    description:"Глянцевая полиуретановая плёнка OVERSALL Flame Copper Brown. ПОД ЗАКАЗ"
  },
  {
    id:"oversall-tpu2017",
    collection:"oversall",
    name:"OVERSALL Soft Light Dynamic Pink",
    type:"gloss",
    article:"TPU2017",
    color:"Pink",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2017-600x678.jpg",
    description:"Глянцевая полиуретановая плёнка OVERSALL Soft Light Dynamic Pink."
  },
  {
    id:"oversall-tpu2018",
    collection:"oversall",
    name:"OVERSALL Laser Rouge Pink",
    type:"gloss",
    article:"TPU2018",
    color:"Pink",
    finish:"Глянец, с шиммером",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2018-600x610.jpg",
    description:"Глянцевая полиуретановая плёнка OVERSALL Laser Rouge Pink с шиммером."
  },
  {
    id:"oversall-tpu2019",
    collection:"oversall",
    name:"OVERSALL Fancy Rouge Pink",
    type:"gloss",
    article:"TPU2019",
    color:"Pink",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2019-600x622.jpg",
    description:"Глянцевая полиуретановая плёнка OVERSALL Fancy Rouge Pink."
  },
  {
    id:"oversall-tpu2020",
    collection:"oversall",
    name:"OVERSALL Fancy Volcanic Gray",
    type:"gloss",
    article:"TPU2020",
    color:"Pink",
    finish:"Глянец, Металлик",
    thickness:"",
    roll:"1,52 × 15 м",
    material:"Полиуретан TPU",
    line:"chameleon",
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2020-600x576.jpg",
    description:"Глянцевая полиуретановая плёнка OVERSALL Fancy Volcanic Gray."
  },
    // OVERSALL — партия 3 (50 позиций)
  {
    id:"oversall-tpu2025", 
    collection:"oversall",
    name:"Star Violet", 
    type:"gloss", 
    article:"TPU2025",
    color:"Purple", 
    finish:"Глянец, Металлик",
    thickness:"", 
    roll:"1,52 × 15 м", 
    material:"Полиуретан TPU",
    line:"", 
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu2025-7-683x1024.jpg", 
    description:"OVERSALL Star Violet."
  },
  {
    id:"oversall-tpu2026", 
    collection:"oversall",
    name:"Silver Magic Purple", 
    type:"gloss", 
    article:"TPU2026",
    color:"Purple", 
    finish:"Глянец, Металлик",
    thickness:"", 
    roll:"1,52 × 15 м", 
    material:"Полиуретан TPU",
    line:"chameleon", 
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2026-600x590.jpg", 
    description:"OVERSALL Silver Magic Purple."
  },
  {
    id:"oversall-tpu2027", 
    collection:"oversall",
    name:"Fancy Grayish Charm Purple", 
    type:"gloss", 
    article:"TPU2027",
    color:"Purple", 
    finish:"Глянец, Металлик",
    thickness:"", 
    roll:"1,52 × 15 м", 
    material:"Полиуретан TPU",
    line:"chameleon", 
    image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/Fancy_Grayish_Purple-2-600x600.jpg", 
    description:"OVERSALL Fancy Grayish Charm Purple."
  },
  {
    id:"oversall-tpu2028", 
    collection:"oversall",
    name:"Rosemary Purple", 
    type:"gloss", 
    article:"TPU2028",
    color:"Purple", 
    finish:"Глянец, Металлик",
    thickness:"", 
    roll:"1,52 × 15 м", 
    material:"Полиуретан TPU",
    line:"", 
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9806-600x600.webp", 
    description:"OVERSALL Rosemary Purple. ПОД ЗАКАЗ"
  },
  {
    id:"oversall-tpu2029", collection:"oversall",
    name:"Victoria Secret Purple", type:"gloss", article:"TPU2029",
    color:"Purple", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9798-600x600.webp", description:"OVERSALL Victoria Secret Purple."
  },
  {
    id:"oversall-tpu2030", collection:"oversall",
    name:"Tiffany Charm Pink", type:"gloss", article:"TPU2030",
    color:"Turquoise", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/2030-600x554.jpg", description:"OVERSALL Tiffany Charm Pink."
  },
  {
    id:"oversall-tpu2031", collection:"oversall",
    name:"Fancy Turquoise Green", type:"gloss", article:"TPU2031",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9590-600x600.webp", description:"OVERSALL Fancy Turquoise Green."
  },
  {
    id:"oversall-tpu2032", collection:"oversall",
    name:"Jade Elegant Green", type:"gloss", article:"TPU2032",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9505-3-600x600.webp", description:"OVERSALL Jade Elegant Green. ПОД ЗАКАЗ"
  },
  {
    id:"oversall-tpu2033", collection:"oversall",
    name:"Oak Green", type:"gloss", article:"TPU2033",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9539-1-600x600.webp", description:"OVERSALL Oak Green."
  },
  {
    id:"oversall-tpu2034", collection:"oversall",
    name:"Royal Green", type:"gloss", article:"TPU2034",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9544-1-600x600.webp", description:"OVERSALL Royal Green."
  },
  {
    id:"oversall-tpu2035", collection:"oversall",
    name:"Metallic Glacier Blue", type:"gloss", article:"TPU2035",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9517-2-600x600.webp", description:"OVERSALL Metallic Glacier Blue. ПОД ЗАКАЗ"
  },
  {
    id:"oversall-tpu2036", collection:"oversall",
    name:"Metallic Fog Blue", type:"gloss", article:"TPU2036",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2036-600x583.jpg", description:"OVERSALL Metallic Fog Blue."
  },
  {
    id:"oversall-tpu2037", collection:"oversall",
    name:"Zandvoort Blue", type:"gloss", article:"TPU2037",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu2037-2-576x1024.jpg", description:"OVERSALL Zandvoort Blue."
  },
  {
    id:"oversall-tpu2038", collection:"oversall",
    name:"Canel Bay Blue", type:"gloss", article:"TPU2038",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/2038-600x746.jpg", description:"OVERSALL Canel Bay Blue."
  },
  {
    id:"oversall-tpu2039", collection:"oversall",
    name:"Sapphire", type:"gloss", article:"TPU2039",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu2039-4-768x576.jpg", description:"OVERSALL Sapphire."
  },
  {
    id:"oversall-tpu2040", collection:"oversall",
    name:"Metallic Montego Blue", type:"gloss", article:"TPU2040",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", 
    image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9538-1-600x600.webp", 
    description:"OVERSALL Metallic Montego Blue."
  },
  {
    id:"oversall-tpu2042", collection:"oversall",
    name:"Metal Silver", type:"gloss", article:"TPU2042",
    color:"Silver", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2042-600x629.jpg", description:"OVERSALL Metal Silver."
  },
  {
    id:"oversall-tpu2043", collection:"oversall",
    name:"Sky Gray", type:"gloss", article:"TPU2043",
    color:"Gray", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9525-1-600x600.webp", description:"OVERSALL Sky Gray."
  },
  {
    id:"oversall-tpu2044", collection:"oversall",
    name:"Black Rose", type:"gloss", article:"TPU2044",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu2044-2-768x510.jpg", description:"OVERSALL Black Rose."
  },
  {
    id:"oversall-tpu2045", collection:"oversall",
    name:"Razer Rose", type:"gloss", article:"TPU2045",
    color:"Black", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2045-600x622.jpg", description:"OVERSALL Razer Rose."
  },
  {
    id:"oversall-tpu2046", collection:"oversall",
    name:"Pearl Black", type:"gloss", article:"TPU2046",
    color:"Black", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9517-1-600x600.webp", description:"OVERSALL Pearl Black."
  },
  {
    id:"oversall-tpu2047", collection:"oversall",
    name:"Dimond White Blue", type:"gloss", article:"TPU2047",
    color:"White", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2047-600x623.jpg", description:"OVERSALL Dimond White Blue."
  },
  {
    id:"oversall-tpu2048", collection:"oversall",
    name:"Glossy Black Magic Purple", type:"gloss", article:"TPU2048",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2048-600x648.jpg", description:"OVERSALL Glossy Black Magic Purple."
  },
  {
    id:"oversall-tpu2049", collection:"oversall",
    name:"Metallic Volcanic Gray", type:"gloss", article:"TPU2049",
    color:"Gray", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9552-600x600.webp", description:"OVERSALL Metallic Volcanic Gray."
  },
  {
    id:"oversall-tpu2050", collection:"oversall",
    name:"Matte White", type:"matte", article:"TPU2050",
    color:"White", finish:"Мат",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9658-1-600x600.webp", description:"OVERSALL Matte White."
  },
  {
    id:"oversall-tpu2051", collection:"oversall",
    name:"Super Matte Black", type:"matte", article:"TPU2051",
    color:"Black", finish:"Мат",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/2051-600x477.jpg", description:"OVERSALL Super Matte Black."
  },
  {
    id:"oversall-tpu2052", collection:"oversall",
    name:"Dreamy Stone Grey", type:"gloss", article:"TPU2052",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9516-1-600x600.webp", description:"OVERSALL Dreamy Stone Grey."
  },
  {
    id:"oversall-tpu2053", collection:"oversall",
    name:"Dreamy Iridescent Purple", type:"gloss", article:"TPU2053",
    color:"Purple", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9555-600x600.webp", description:"OVERSALL Dreamy Iridescent Purple."
  },
  {
    id:"oversall-tpu2054", collection:"oversall",
    name:"Metal Gold", type:"gloss", article:"TPU2054",
    color:"Gold", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9625-1-600x600.webp", description:"OVERSALL Metal Gold."
  },
  {
    id:"oversall-tpu2056", collection:"oversall",
    name:"Crystal Shard Grey", type:"gloss", article:"TPU2056",
    color:"Gray", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9791-600x600.webp", description:"OVERSALL Crystal Shard Grey."
  },
  {
    id:"oversall-tpu2057", collection:"oversall",
    name:"Laser Silver", type:"gloss", article:"TPU2057",
    color:"Gray", finish:"Глянец, с шиммером, Хамелеон",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9732-600x600.webp", description:"OVERSALL Laser Silver."
  },
  {
    id:"oversall-tpu2058", collection:"oversall",
    name:"Alex Green", type:"gloss", article:"TPU2058",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9549-600x600.webp", description:"OVERSALL Alex Green."
  },
  {
    id:"oversall-tpu3001", collection:"oversall",
    name:"Lava Orange B", type:"gloss", article:"TPU3001",
    color:"Orange", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9646-2-600x600.webp", description:"OVERSALL Lava Orange B."
  },
  {
    id:"oversall-tpu3002", collection:"oversall",
    name:"Meteor Blue", type:"gloss", article:"TPU3002",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9519-1-600x600.webp", description:"OVERSALL Meteor Blue."
  },
  {
    id:"oversall-tpu3003", collection:"oversall",
    name:"Sunshine Purple", type:"gloss", article:"TPU3003",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3003-600x594.jpg", description:"OVERSALL Sunshine Purple."
  },
  {
    id:"oversall-tpu3004", collection:"oversall",
    name:"Deep Agate", type:"gloss", article:"TPU3004",
    color:"Red", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3004-600x548.jpg", description:"OVERSALL Deep Agate. Цвета: красный и чёрный."
  },
  {
    id:"oversall-tpu3005", collection:"oversall",
    name:"Spirit Mirror Purple", type:"gloss", article:"TPU3005",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3005-600x654.jpg", description:"OVERSALL Spirit Mirror Purple."
  },
  {
    id:"oversall-tpu3006", collection:"oversall",
    name:"Galaxy Purple", type:"gloss", article:"TPU3006",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3006-600x753.jpg", description:"OVERSALL Galaxy Purple."
  },
  {
    id:"oversall-tpu3007", collection:"oversall",
    name:"Aurora Green", type:"gloss", article:"TPU3007",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3007-600x806.jpg", description:"OVERSALL Aurora Green."
  },
  {
    id:"oversall-tpu3008", collection:"oversall",
    name:"Dawn Gold", type:"gloss", article:"TPU3008",
    color:"Gold", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3008-600x813.jpg", description:"OVERSALL Dawn Gold."
  },
  {
    id:"oversall-tpu3009", collection:"oversall",
    name:"Antarctic Star Blue", type:"gloss", article:"TPU3009",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3009-600x589.jpg", description:"OVERSALL Antarctic Star Blue."
  },
  {
    id:"oversall-tpu3010", collection:"oversall",
    name:"Cream Yellow", type:"gloss", article:"TPU3010",
    color:"Yellow", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3010-600x604.jpg", description:"OVERSALL Cream Yellow."
  },
  {
    id:"oversall-tpu3011", collection:"oversall",
    name:"Cloudy Yellow", type:"gloss", article:"TPU3011",
    color:"Yellow", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3011-600x694.jpg", description:"OVERSALL Cloudy Yellow."
  },
  {
    id:"oversall-tpu3012", collection:"oversall",
    name:"Sky Mirror Pink", type:"gloss", article:"TPU3012",
    color:"Beige", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9523-600x600.webp", description:"OVERSALL Sky Mirror Pink."
  },
  {
    id:"oversall-tpu3013", collection:"oversall",
    name:"Dawn Mist Green", type:"gloss", article:"TPU3013",
    color:"Green", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9503-2-600x600.webp", description:"OVERSALL Dawn Mist Green."
  },
  {
    id:"oversall-tpu3014", collection:"oversall",
    name:"Crimson", type:"gloss", article:"TPU3014",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9819-2-600x600.webp", description:"OVERSALL Crimson."
  },
  {
    id:"oversall-tpu3015", collection:"oversall",
    name:"Forest Green", type:"gloss", article:"TPU3015",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9537-1-600x600.webp", description:"OVERSALL Forest Green."
  },
  {
    id:"oversall-tpu3016", collection:"oversall",
    name:"Glacier Blue", type:"gloss", article:"TPU3016",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9546-1-600x600.webp", description:"OVERSALL Glacier Blue."
  },
  {
    id:"oversall-tpu3017", collection:"oversall",
    name:"Soapstone Gray", type:"gloss", article:"TPU3017",
    color:"Silver", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9522-1-600x600.webp", description:"OVERSALL Soapstone Gray."
  },
  {
    id:"oversall-tpu3018", collection:"oversall",
    name:"Sea Wind Blue", type:"gloss", article:"TPU3018",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9495-600x600.webp", description:"OVERSALL Sea Wind Blue."
  },
  // OVERSALL — партия 4 (50 позиций)
  {
    id:"oversall-tpu3019", collection:"oversall",
    name:"Volcanic Yellow", type:"gloss", article:"TPU3019",
    color:"Yellow", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9541-1-600x600.webp", description:"OVERSALL Volcanic Yellow."
  },
  {
    id:"oversall-tpu3020", collection:"oversall",
    name:"Marley Purple", type:"gloss", article:"TPU3020",
    color:"Purple", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9820-2-600x600.webp", description:"OVERSALL Marley Purple."
  },
  {
    id:"oversall-tpu3021", collection:"oversall",
    name:"Aquila Metal", type:"gloss", article:"TPU3021",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9560-600x600.webp", description:"OVERSALL Aquila Metal."
  },
  {
    id:"oversall-tpu3022", collection:"oversall",
    name:"Racing Orange", type:"gloss", article:"TPU3022",
    color:"Orange", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9814-2-600x600.webp", description:"OVERSALL Racing Orange."
  },
  {
    id:"oversall-tpu3023", collection:"oversall",
    name:"Tiffany", type:"gloss", article:"TPU3023",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9784-600x600.webp", description:"OVERSALL Tiffany."
  },
  {
    id:"oversall-tpu3024", collection:"oversall",
    name:"Soul Red", type:"gloss", article:"TPU3024",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9515-1-600x600.webp", description:"OVERSALL Soul Red."
  },
  {
    id:"oversall-tpu3025", collection:"oversall",
    name:"Byron Bay Blue", type:"gloss", article:"TPU3025",
    color:"Gray", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9523-1-600x600.webp", description:"OVERSALL Byron Bay Blue."
  },
  {
    id:"oversall-tpu3026", collection:"oversall",
    name:"Santorini Black", type:"gloss", article:"TPU3026",
    color:"Black", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9565-1-600x600.webp", description:"OVERSALL Santorini Black."
  },
  {
    id:"oversall-tpu3027", collection:"oversall",
    name:"Tuscany Blue", type:"gloss", article:"TPU3027",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9509-600x600.webp", description:"OVERSALL Tuscany Blue."
  },
  {
    id:"oversall-tpu3028", collection:"oversall",
    name:"Venetian Purple", type:"gloss", article:"TPU3028",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9824-600x600.webp", description:"OVERSALL Venetian Purple."
  },
  {
    id:"oversall-tpu3029", collection:"oversall",
    name:"Pearl White", type:"gloss", article:"TPU3029",
    color:"Gray", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/oversall-tpu3029-1-768x924.jpg", description:"OVERSALL Pearl White."
  },
  {
    id:"oversall-tpu3030", collection:"oversall",
    name:"Morganite Pink", type:"gloss", article:"TPU3030",
    color:"Red", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9534-600x600.webp", description:"OVERSALL Morganite Pink."
  },
  {
    id:"oversall-tpu3031", collection:"oversall",
    name:"Amethyst", type:"gloss", article:"TPU3031",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9547-600x600.webp", description:"OVERSALL Amethyst."
  },
  {
    id:"oversall-tpu3032", collection:"oversall",
    name:"Murihuai White", type:"gloss", article:"TPU3032",
    color:"White", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9504-2-600x600.webp", description:"OVERSALL Murihuai White."
  },
  {
    id:"oversall-tpu3033", collection:"oversall",
    name:"Starry Grayish Phantom", type:"gloss", article:"TPU3033",
    color:"Gray", finish:"Глянец, Хамелеон",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9543-600x600.webp", description:"OVERSALL Starry Grayish Phantom. Цвета: розовый и серый."
  },
  {
    id:"oversall-tpu3034", collection:"oversall",
    name:"Maraschino", type:"gloss", article:"TPU3034",
    color:"Red", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9557-1-600x600.webp", description:"OVERSALL Maraschino. Цвета: красный и чёрный."
  },
  {
    id:"oversall-tpu3035", collection:"oversall",
    name:"Lyric Copper", type:"gloss", article:"TPU3035",
    color:"Black", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9496-1-600x600.webp", description:"OVERSALL Lyric Copper."
  },
  {
    id:"oversall-tpu3036", collection:"oversall",
    name:"Sagano Green", type:"gloss", article:"TPU3036",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3036-600x494.jpg", description:"OVERSALL Sagano Green."
  },
  {
    id:"oversall-tpu3037", collection:"oversall",
    name:"Explosion Purple", type:"gloss", article:"TPU3037",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3037-3-768x576.jpg", description:"OVERSALL Explosion Purple."
  },
  {
    id:"oversall-tpu3038", collection:"oversall",
    name:"Sunflower Yellow", type:"gloss", article:"TPU3038",
    color:"Yellow", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9813-1-600x600.webp", description:"OVERSALL Sunflower Yellow."
  },
  {
    id:"oversall-tpu3041", collection:"oversall",
    name:"Mary Kay Pink", type:"gloss", article:"TPU3041",
    color:"Pink", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3041-600x612.jpg", description:"OVERSALL Mary Kay Pink."
  },
  {
    id:"oversall-tpu3042", collection:"oversall",
    name:"Akha Gold", type:"gloss", article:"TPU3042",
    color:"Gold", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/Ge7hevzwC7r23ACIrgk7y7O853q0H5IUErJKxwXz8CCGFN9vydjdImgIxSi1VQhIAtLn59bOHlPO1J02Arlmg8Dz.jpg", description:"OVERSALL Akha Gold."
  },
  {
    id:"oversall-tpu3044", collection:"oversall",
    name:"Modena Yellow", type:"gloss", article:"TPU3044",
    color:"Yellow", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9542-1-600x600.webp", description:"OVERSALL Modena Yellow."
  },
  {
    id:"oversall-tpu3045", collection:"oversall",
    name:"Renovatting Ferrari Red", type:"gloss", article:"TPU3045",
    color:"Red", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3045-2-768x1024.jpg", description:"OVERSALL Renovatting Ferrari Red."
  },
  {
    id:"oversall-tpu3046", collection:"oversall",
    name:"Francesca Green", type:"gloss", article:"TPU3046",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9764-600x600.webp", description:"OVERSALL Francesca Green."
  },
  {
    id:"oversall-tpu3047", collection:"oversall",
    name:"Grayish Violet", type:"gloss", article:"TPU3047",
    color:"Purple", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9805-600x600.webp", description:"OVERSALL Grayish Violet."
  },
  {
    id:"oversall-tpu3048", collection:"oversall",
    name:"Alpine Green", type:"gloss", article:"TPU3048",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9614-600x600.webp", description:"OVERSALL Alpine Green."
  },
  {
    id:"oversall-tpu3049", collection:"oversall",
    name:"Coal Gray", type:"gloss", article:"TPU3049",
    color:"Gray", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9498-1-600x600.webp", description:"OVERSALL Coal Gray."
  },
  {
    id:"oversall-tpu3050", collection:"oversall",
    name:"Retro Green", type:"gloss", article:"TPU3050",
    color:"Green", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9510-600x600.webp", description:"OVERSALL Retro Green."
  },
  {
    id:"oversall-tpu3051", collection:"oversall",
    name:"Deep Verdant Green", type:"gloss", article:"TPU3051",
    color:"Green", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9544-600x600.webp", description:"OVERSALL Deep Verdant Green."
  },
  {
    id:"oversall-tpu3052", collection:"oversall",
    name:"Deep Glacier Blue", type:"gloss", article:"TPU3052",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9516-600x600.webp", description:"OVERSALL Deep Glacier Blue."
  },
  {
    id:"oversall-tpu3054", collection:"oversall",
    name:"Pearlescent White", type:"gloss", article:"TPU3054",
    color:"White", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9615-600x600.webp", description:"OVERSALL Pearlescent White."
  },
  {
    id:"oversall-tpu3055", collection:"oversall",
    name:"Paint Chocolate", type:"gloss", article:"TPU3055",
    color:"Brown", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9511-2-600x600.webp", description:"OVERSALL Paint Chocolate."
  },
  {
    id:"oversall-tpu3056", collection:"oversall",
    name:"GT Violet", type:"gloss", article:"TPU3056",
    color:"Purple", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3056-600x528.jpg", description:"OVERSALL GT Violet."
  },
  {
    id:"oversall-tpu3057", collection:"oversall",
    name:"Turquoise Green", type:"gloss", article:"TPU3057",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3057-600x507.jpg", description:"OVERSALL Turquoise Green. Цвета: зелёный и чёрный."
  },
  {
    id:"oversall-tpu3058", collection:"oversall",
    name:"Original Champagne Gold", type:"gloss", article:"TPU3058",
    color:"Gold", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9640-1-600x600.webp", description:"OVERSALL Original Champagne Gold."
  },
  {
    id:"oversall-tpu3059", collection:"oversall",
    name:"Emerald Green Metallic", type:"gloss", article:"TPU3059",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/07/oversall-tpu3059-1-768x925.jpg", description:"OVERSALL Emerald Green Metallic."
  },
  {
    id:"oversall-tpu3060", collection:"oversall",
    name:"Verdant Green", type:"gloss", article:"TPU3060",
    color:"Green", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9543-1-600x600.webp", description:"OVERSALL Verdant Green."
  },
  {
    id:"oversall-tpu3061", collection:"oversall",
    name:"Turquoise Blue", type:"gloss", article:"TPU3061",
    color:"Blue", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9506-1-600x600.webp", description:"OVERSALL Turquoise Blue."
  },
  {
    id:"oversall-tpu3062", collection:"oversall",
    name:"Champagne Gold", type:"gloss", article:"TPU3062",
    color:"Gold", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu3062-2-768x576.jpg", description:"OVERSALL Champagne Gold."
  },
  {
    id:"oversall-tpu3063", collection:"oversall",
    name:"Arabic Gray", type:"gloss", article:"TPU3063",
    color:"Gray", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3063-3.jpg", description:"OVERSALL Arabic Gray."
  },
  {
    id:"oversall-tpu3064", collection:"oversall",
    name:"Moonstone Gray", type:"gloss", article:"TPU3064",
    color:"Gray", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9560-1-600x600.webp", description:"OVERSALL Moonstone Gray."
  },
  {
    id:"oversall-tpu3065", collection:"oversall",
    name:"Bright Graphite Gray", type:"gloss", article:"TPU3065",
    color:"Black", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9535-600x600.webp", description:"OVERSALL Bright Graphite Gray."
  },
  {
    id:"oversall-tpu3066", collection:"oversall",
    name:"Metallic Black", type:"gloss", article:"TPU3066",
    color:"Black", finish:"Глянец, с шиммером",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9576-600x600.webp", description:"OVERSALL Metallic Black."
  },
  {
    id:"oversall-tpu3067", collection:"oversall",
    name:"Obsidian Black", type:"gloss", article:"TPU3067",
    color:"Black", finish:"Глянец, Металлик",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9495-1-600x600.webp", description:"OVERSALL Obsidian Black."
  },
  {
    id:"oversall-tpu3069", collection:"oversall",
    name:"Sahara Yellow", type:"gloss", article:"TPU3069",
    color:"Beige", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9782-600x600.webp", description:"OVERSALL Sahara Yellow."
  },
  {
    id:"oversall-tpu3070", collection:"oversall",
    name:"Desert Storm", type:"gloss", article:"TPU3070",
    color:"Beige", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9626-1-600x600.webp", description:"OVERSALL Desert Storm."
  },
  {
    id:"oversall-tpu3071", collection:"oversall",
    name:"Desert Yellow", type:"gloss", article:"TPU3071",
    color:"Beige", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9776-600x600.webp", description:"OVERSALL Desert Yellow."
  },
  {
    id:"oversall-tpu3072", collection:"oversall",
    name:"Orginal Desert Yellow", type:"gloss", article:"TPU3072",
    color:"Beige", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9493-1-600x600.webp", description:"OVERSALL Orginal Desert Yellow."
  },
  {
    id:"oversall-tpu3073", collection:"oversall",
    name:"Porcelain Blue", type:"gloss", article:"TPU3073",
    color:"Blue", finish:"Глянец",
    thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
    line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9497-600x600.webp", description:"OVERSALL Porcelain Blue."
  },
  // OVERSALL — партия 5 (50 позиций)
{
  id:"oversall-tpu3074", collection:"oversall",
  name:"Volcanic Gray", type:"gloss", article:"TPU3074",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3074-2.jpg", description:"OVERSALL Volcanic Gray."
},
{
  id:"oversall-tpu3075", collection:"oversall",
  name:"Super Black", type:"gloss", article:"TPU3075",
  color:"Black", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9532-1-600x600.webp", description:"OVERSALL Super Black."
},
{
  id:"oversall-tpu3076", collection:"oversall",
  name:"Papaiya Orange", type:"gloss", article:"TPU3076",
  color:"Orange", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3076-4.jpg", description:"OVERSALL Papaiya Orange."
},
{
  id:"oversall-tpu3077", collection:"oversall",
  name:"Madeira Metallic Gold", type:"gloss", article:"TPU3077",
  color:"Gold", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3077-3.jpg", description:"OVERSALL Madeira Metallic Gold. Цвета: коричневый и золото."
},
{
  id:"oversall-tpu3078", collection:"oversall",
  name:"Iced Berry Pink", type:"gloss", article:"TPU3078",
  color:"Pink", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3078-600x551.jpg", description:"OVERSALL Iced Berry Pink."
},
{
  id:"oversall-tpu3079", collection:"oversall",
  name:"Glazed Tata Red", type:"gloss", article:"TPU3079",
  color:"Red", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3079-600x567.jpg", description:"OVERSALL Glazed Tata Red."
},
{
  id:"oversall-tpu3080", collection:"oversall",
  name:"Peach Rosewood", type:"gloss", article:"TPU3080",
  color:"Brown", finish:"Глянец, с шиммером",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3080.jpg", description:"OVERSALL Peach Rosewood."
},
{
  id:"oversall-tpu3081", collection:"oversall",
  name:"Metallic Amethyst", type:"gloss", article:"TPU3081",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9545-1-600x600.webp", description:"OVERSALL Metallic Amethyst."
},
{
  id:"oversall-tpu3082", collection:"oversall",
  name:"Cuprite", type:"gloss", article:"TPU3082",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9555-1-600x600.webp", description:"OVERSALL Cuprite."
},
{
  id:"oversall-tpu3083", collection:"oversall",
  name:"Metallic Leblon Purple", type:"gloss", article:"TPU3083",
  color:"Brown", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3083-600x800.jpg", description:"OVERSALL Metallic Leblon Purple."
},
{
  id:"oversall-tpu3084", collection:"oversall",
  name:"Fantasy Fluorescent Yellow", type:"gloss", article:"TPU3084",
  color:"Yellow", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3084-3.jpg", description:"OVERSALL Fantasy Fluorescent Yellow."
},
{
  id:"oversall-tpu3085", collection:"oversall",
  name:"Fantasy Gold Green", type:"gloss", article:"TPU3085",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3085-2.jpg", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"", description:"OVERSALL Fantasy Gold Green."
},
{
  id:"oversall-tpu3086", collection:"oversall",
  name:"Racing Green", type:"gloss", article:"TPU3086",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3086-2.jpg", description:"OVERSALL Racing Green."
},
{
  id:"oversall-tpu3087", collection:"oversall",
  name:"Olive Green", type:"gloss", article:"TPU3087",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9524-600x600.webp", description:"OVERSALL Olive Green."
},
{
  id:"oversall-tpu3088", collection:"oversall",
  name:"Aventurine Green", type:"gloss", article:"TPU3088",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3088-600x497.jpg", description:"OVERSALL Aventurine Green."
},
{
  id:"oversall-tpu3089", collection:"oversall",
  name:"Sand Green", type:"gloss", article:"TPU3089",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9542-600x600.webp", description:"OVERSALL Sand Green."
},
{
  id:"oversall-tpu3090", collection:"oversall",
  name:"Metallic Ice Blue", type:"gloss", article:"TPU3090",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9643-1-600x600.webp", description:"OVERSALL Metallic Ice Blue."
},
{
  id:"oversall-tpu3091", collection:"oversall",
  name:"Gife Blue", type:"gloss", article:"TPU3091",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9508-600x600.webp", description:"OVERSALL Gife Blue."
},
{
  id:"oversall-tpu3092", collection:"oversall",
  name:"Lugano Blue", type:"gloss", article:"TPU3092",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9510-2-600x600.webp", description:"OVERSALL Lugano Blue."
},
{
  id:"oversall-tpu3093", collection:"oversall",
  name:"Gentian Blue", type:"gloss", article:"TPU3093",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9502-1-600x600.webp", description:"OVERSALL Gentian Blue."
},
{
  id:"oversall-tpu3094", collection:"oversall",
  name:"Metallic Blue", type:"gloss", article:"TPU3094",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3094-600x658.jpg", description:"OVERSALL Metallic Blue."
},
{
  id:"oversall-tpu3095", collection:"oversall",
  name:"Elegant Gray", type:"gloss", article:"TPU3095",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3095-2.jpg", description:"OVERSALL Elegant Gray."
},
{
  id:"oversall-tpu3097", collection:"oversall",
  name:"Signal Yellow", type:"gloss", article:"TPU3097",
  color:"Yellow", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9535-2-600x600.webp", description:"OVERSALL Signal Yellow."
},
{
  id:"oversall-tpu3098", collection:"oversall",
  name:"Crystal Orange Red", type:"gloss", article:"TPU3098",
  color:"Orange", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3098-2.jpg", description:"OVERSALL Crystal Orange Red."
},
{
  id:"oversall-tpu3099", collection:"oversall",
  name:"Lava Orange A", type:"gloss", article:"TPU3099",
  color:"Orange", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9817-2-600x600.webp", description:"OVERSALL Lava Orange A."
},
{
  id:"oversall-tpu3100", collection:"oversall",
  name:"Shell Pink", type:"gloss", article:"TPU3100",
  color:"Pink", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9774-600x600.webp", description:"OVERSALL Shell Pink."
},
{
  id:"oversall-tpu3101", collection:"oversall",
  name:"Provence Purple", type:"gloss", article:"TPU3101",
  color:"Purple", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9807-600x600.webp", description:"OVERSALL Provence Purple."
},
{
  id:"oversall-tpu3102", collection:"oversall",
  name:"Starlight Ruby Red", type:"gloss", article:"TPU3102",
  color:"Red", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9501-600x600.webp", description:"OVERSALL Starlight Ruby Red."
},
{
  id:"oversall-tpu3104", collection:"oversall",
  name:"Armoured Green (Mouse Green)", type:"gloss", article:"TPU3104",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9500-2-600x600.webp", description:"OVERSALL Armoured Green (Mouse Green)."
},
{
  id:"oversall-tpu3105", collection:"oversall",
  name:"Onium Green", type:"gloss", article:"TPU3105",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9498-600x600.webp", description:"OVERSALL Onium Green."
},
{
  id:"oversall-tpu3106", collection:"oversall",
  name:"Acid Green", type:"gloss", article:"TPU3106",
  color:"Yellow", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu3106-2-600x600.jpg", description:"OVERSALL Acid Green."
},
{
  id:"oversall-tpu3107", collection:"oversall",
  name:"Grayish Green", type:"gloss", article:"TPU3107",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9618-1-600x600.webp", description:"OVERSALL Grayish Green."
},
{
  id:"oversall-tpu3109", collection:"oversall",
  name:"Black Olive Green", type:"gloss", article:"TPU3109",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3109-2-768x576.jpg", description:"OVERSALL Black Olive Green."
},
{
  id:"oversall-tpu3110", collection:"oversall",
  name:"Meisen Blue", type:"gloss", article:"TPU3110",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9493-600x600.webp", description:"OVERSALL Meisen Blue."
},
{
  id:"oversall-tpu3111", collection:"oversall",
  name:"Miami Blue", type:"gloss", article:"TPU3111",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9496-600x600.webp", description:"OVERSALL Miami Blue."
},
{
  id:"oversall-tpu3112", collection:"oversall",
  name:"Neptune Blue", type:"gloss", article:"TPU3112",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9540-1-600x600.webp", description:"OVERSALL Neptune Blue."
},
{
  id:"oversall-tpu3113", collection:"oversall",
  name:"Agate Gray", type:"gloss", article:"TPU3113",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9566-600x600.webp", description:"OVERSALL Agate Gray."
},
{
  id:"oversall-tpu3114", collection:"oversall",
  name:"Cement Light Gray", type:"gloss", article:"TPU3114",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9491-600x600.webp", description:"OVERSALL Cement Light Gray."
},
{
  id:"oversall-tpu3115", collection:"oversall",
  name:"Mystery Gray", type:"gloss", article:"TPU3115",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu3115-1-768x1024.jpg", description:"OVERSALL Mystery Gray."
},
{
  id:"oversall-tpu3116", collection:"oversall",
  name:"Slate Gray Light", type:"gloss", article:"TPU3116",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9546-600x600.webp", description:"OVERSALL Slate Gray Light."
},
{
  id:"oversall-tpu3117", collection:"oversall",
  name:"Polar Gray", type:"gloss", article:"TPU3117",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9498-2-600x600.webp", description:"OVERSALL Polar Gray."
},
{
  id:"oversall-tpu3118", collection:"oversall",
  name:"Brocade Red", type:"gloss", article:"TPU3118",
  color:"Red", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9496-2-600x600.webp", description:"OVERSALL Brocade Red."
},
{
  id:"oversall-tpu3119", collection:"oversall",
  name:"Bright Black Charm Purple", type:"gloss", article:"TPU3119",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu3119-2-576x1024.jpg", description:"OVERSALL Bright Black Charm Purple."
},
{
  id:"oversall-tpu3120", collection:"oversall",
  name:"Eucalyptus Blue", type:"gloss", article:"TPU3120",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9503-600x600.webp", description:"OVERSALL Eucalyptus Blue."
},
{
  id:"oversall-tpu3121", collection:"oversall",
  name:"Mamba Green", type:"gloss", article:"TPU3121",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3121-600x488.jpg", description:"OVERSALL Mamba Green."
},
{
  id:"oversall-tpu3122", collection:"oversall",
  name:"Metallic British Green", type:"gloss", article:"TPU3122",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3122-3-768x998.jpg", description:"OVERSALL Metallic British Green."
},
{
  id:"oversall-tpu3123", collection:"oversall",
  name:"British Green", type:"gloss", article:"TPU3123",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3123-600x605.jpg", description:"OVERSALL British Green."
},
{
  id:"oversall-tpu3124", collection:"oversall",
  name:"Diamond Aurora Green", type:"gloss", article:"TPU3124",
  color:"Green", finish:"Глянец, Хамелеон",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9625-600x600.webp", description:"OVERSALL Diamond Aurora Green. Цвета: зелёный и фиолетовый."
},
{
  id:"oversall-tpu3125", collection:"oversall",
  name:"Carbon Grayish Blue", type:"gloss", article:"TPU3125",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"carbon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3125-600x679.jpg", description:"OVERSALL Carbon Grayish Blue."
},
{
  id:"oversall-tpu3127", collection:"oversall",
  name:"Brooklyn Gray", type:"gloss", article:"TPU3127",
  color:"Gray", finish:"Глянец, с шиммером",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9548-1-600x600.webp", description:"OVERSALL Brooklyn Gray."
},
// OVERSALL — партия 6 (50 позиций)
{
  id:"oversall-tpu3128", collection:"oversall",
  name:"Berina Gray", type:"gloss", article:"TPU3128",
  color:"Gray", finish:"Глянец, с шиммером",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3128-600x609.jpg", description:"OVERSALL Berina Gray."
},
{
  id:"oversall-tpu3129", collection:"oversall",
  name:"Blue Crystal Black", type:"gloss", article:"TPU3129",
  color:"Black", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/oversall-tpu3129-1.jpg", description:"OVERSALL Blue Crystal Black."
},
{
  id:"oversall-tpu3130", collection:"oversall",
  name:"High Elegant White", type:"gloss", article:"TPU3130",
  color:"White", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9523-2-600x600.webp", description:"OVERSALL High Elegant White."
},
{
  id:"oversall-tpu3131", collection:"oversall",
  name:"Pepper White", type:"gloss", article:"TPU3131",
  color:"Beige", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3131-600x652.jpg", description:"OVERSALL Pepper White."
},
{
  id:"oversall-tpu3132", collection:"oversall",
  name:"Rock Gray", type:"gloss", article:"TPU3132",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9499-1-600x600.webp", description:"OVERSALL Rock Gray."
},
{
  id:"oversall-tpu3133", collection:"oversall",
  name:"Gotland Green", type:"gloss", article:"TPU3133",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9555-2-600x600.webp", description:"OVERSALL Gotland Green."
},
{
  id:"oversall-tpu3134", collection:"oversall",
  name:"Sonoma Green", type:"gloss", article:"TPU3134",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/IMG_1007.jpg", description:"OVERSALL Sonoma Green."
},
{
  id:"oversall-tpu3135", collection:"oversall",
  name:"Sepang Blue", type:"gloss", article:"TPU3135",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9508-1-600x600.webp", description:"OVERSALL Sepang Blue."
},
{
  id:"oversall-tpu3136", collection:"oversall",
  name:"Navarre Blue", type:"gloss", article:"TPU3136",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3136-600x664.jpg", description:"OVERSALL Navarre Blue."
},
{
  id:"oversall-tpu3137", collection:"oversall",
  name:"Nardo Gray", type:"gloss", article:"TPU3137",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9528-1-600x600.webp", description:"OVERSALL Nardo Gray."
},
{
  id:"oversall-tpu3138", collection:"oversall",
  name:"Tourmaline Gray", type:"gloss", article:"TPU3138",
  color:"Gray", finish:"Глянец, с шиммером",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu3138-3.jpg", description:"OVERSALL Tourmaline Gray."
},
{
  id:"oversall-tpu3139", collection:"oversall",
  name:"Combat Green", type:"gloss", article:"TPU3139",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9517-600x600.webp", description:"OVERSALL Combat Green."
},
{
  id:"oversall-tpu3140", collection:"oversall",
  name:"Viper Green", type:"gloss", article:"TPU3140",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/TPU3140-600x600.webp", description:"OVERSALL Viper Green."
},
{
  id:"oversall-tpu3141", collection:"oversall",
  name:"Lizard Green", type:"gloss", article:"TPU3141",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3141-600x554.jpg", description:"OVERSALL Lizard Green."
},
{
  id:"oversall-tpu3142", collection:"oversall",
  name:"Hell Green", type:"gloss", article:"TPU3142",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/tpu3142-8-768x960.jpg", description:"OVERSALL Hell Green."
},
{
  id:"oversall-tpu3143", collection:"oversall",
  name:"Battleship Gray", type:"gloss", article:"TPU3143",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9553-600x600.webp", description:"OVERSALL Battleship Gray."
},
{
  id:"oversall-tpu3144", collection:"oversall",
  name:"Brigh Dark Gray", type:"gloss", article:"TPU3144",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3144-600x606.jpg", description:"OVERSALL Brigh Dark Gray."
},
{
  id:"oversall-tpu3147", collection:"oversall",
  name:"Nano Gray", type:"gloss", article:"TPU3147",
  color:"Gray", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3147-600x561.jpg", description:"OVERSALL Nano Gray."
},
{
  id:"oversall-tpu3149", collection:"oversall",
  name:"Martin Racing Green", type:"gloss", article:"TPU3149",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/3149-600x776.jpg", description:"OVERSALL Martin Racing Green."
},
{
  id:"oversall-tpu3150", collection:"oversall",
  name:"Hardlin Green", type:"gloss", article:"TPU3150",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/09/3150-600x523.jpg", description:"OVERSALL Hardlin Green."
},
{
  id:"oversall-tpu3151", collection:"oversall",
  name:"Rainbow Emerald", type:"gloss", article:"TPU3151",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu3151-3-768x1024.jpg", description:"OVERSALL Rainbow Emerald."
},
{
  id:"oversall-tpu3152", collection:"oversall",
  name:"Shark Blue", type:"gloss", article:"TPU3152",
  color:"Blue", finish:"Глянец, с шиммером",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9569-1-600x600.webp", description:"OVERSALL Shark Blue."
},
{
  id:"oversall-tpu3153", collection:"oversall",
  name:"Royal Indigo", type:"gloss", article:"TPU3153",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3153-600x637.jpg", description:"OVERSALL Royal Indigo."
},
{
  id:"oversall-tpu3154", collection:"oversall",
  name:"Diamond Blue", type:"gloss", article:"TPU3154",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"diamond", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3154-600x660.jpg", description:"OVERSALL Diamond Blue."
},
{
  id:"oversall-tpu3155", collection:"oversall",
  name:"Silver Fox Gray", type:"gloss", article:"TPU3155",
  color:"Silver", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/3155-600x675.jpg", description:"OVERSALL Silver Fox Gray."
},
{
  id:"oversall-tpu3156", collection:"oversall",
  name:"Racing Green", type:"gloss", article:"TPU3156",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9533-2-600x600.webp", description:"OVERSALL Racing Green."
},
{
  id:"oversall-tpu3157", collection:"oversall",
  name:"Cold Crystal Light Blue", type:"gloss", article:"TPU3157",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/TPU3157-600x600.webp", description:"OVERSALL Cold Crystal Light Blue."
},
{
  id:"oversall-tpu3158", collection:"oversall",
  name:"Brilliant Magenta", type:"gloss", article:"TPU3158",
  color:"Red", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9502-600x600.webp", description:"OVERSALL Brilliant Magenta."
},
{
  id:"oversall-tpu3159", collection:"oversall",
  name:"Parrot Green", type:"gloss", article:"TPU3159",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/12/tpu3159-3.jpg", description:"OVERSALL Parrot Green."
},
{
  id:"oversall-tpu3160", collection:"oversall",
  name:"Colorful Ice Blue", type:"gloss", article:"TPU3160",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9689-600x600.webp", description:"OVERSALL Colorful Ice Blue."
},
{
  id:"oversall-tpu3161", collection:"oversall",
  name:"Paint RS Pearl Grape Purple", type:"gloss", article:"TPU3161",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/06/TPU3161-600x600.webp", description:"OVERSALL Paint RS Pearl Grape Purple."
},
{
  id:"oversall-tpu3162", collection:"oversall",
  name:"Crystal Sapphire Blue", type:"gloss", article:"TPU3162",
  color:"Blue", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9795-600x600.webp", description:"OVERSALL Crystal Sapphire Blue."
},
{
  id:"oversall-tpu3163", collection:"oversall",
  name:"Shadow Blue", type:"gloss", article:"TPU3163",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9503-1-600x600.webp", description:"OVERSALL Shadow Blue."
},
{
  id:"oversall-tpu3164", collection:"oversall",
  name:"Paint Passion Pink", type:"gloss", article:"TPU3164",
  color:"Pink", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9519-600x600.webp", description:"OVERSALL Paint Passion Pink."
},
{
  id:"oversall-tpu3165", collection:"oversall",
  name:"Paint Burgundy Red", type:"gloss", article:"TPU3165",
  color:"Red", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9548-2-600x600.webp", description:"OVERSALL Paint Burgundy Red."
},
{
  id:"oversall-tpu3166", collection:"oversall",
  name:"Glass Blue", type:"gloss", article:"TPU3166",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9509-1-600x600.webp", description:"OVERSALL Glass Blue."
},
{
  id:"oversall-tpu3168", collection:"oversall",
  name:"Ultra Violet", type:"gloss", article:"TPU3168",
  color:"Purple", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9812-600x600.webp", description:"OVERSALL Ultra Violet."
},
{
  id:"oversall-tpu3170", collection:"oversall",
  name:"Crystal Olive Green", type:"gloss", article:"TPU3170",
  color:"Green", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9511-1-600x600.webp", description:"OVERSALL Crystal Olive Green."
},
{
  id:"oversall-tpu3171", collection:"oversall",
  name:"Mokami", type:"gloss", article:"TPU3171",
  color:"Gold", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9762-600x600.webp", description:"OVERSALL Mokami."
},
{
  id:"oversall-tpu3173", collection:"oversall",
  name:"Yanwei Purple", type:"gloss", article:"TPU3173",
  color:"Purple", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9811-600x600.webp", description:"OVERSALL Yanwei Purple."
},
{
  id:"oversall-tpu3174", collection:"oversall",
  name:"Blazing Flames Orange", type:"gloss", article:"TPU3174",
  color:"Orange", finish:"Глянец",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9815-600x600.webp", description:"OVERSALL Blazing Flames Orange."
},
{
  id:"oversall-tpu4001", collection:"oversall",
  name:"Liquid Metallic Mousse White", type:"gloss", article:"TPU4001",
  color:"White", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9514-600x600.webp", description:"OVERSALL Liquid Metallic Mousse White."
},
{
  id:"oversall-tpu4002", collection:"oversall",
  name:"Liquid Metallic Coffee", type:"gloss", article:"TPU4002",
  color:"Brown", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9550-1-600x600.webp", description:"OVERSALL Liquid Metallic Coffee."
},
{
  id:"oversall-tpu4003", collection:"oversall",
  name:"Liquid Metallic Shell Pink", type:"gloss", article:"TPU4003",
  color:"Pink", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9619-600x600.webp", description:"OVERSALL Liquid Metallic Shell Pink."
},
{
  id:"oversall-tpu4004", collection:"oversall",
  name:"Liquid Metallic Jedi Pink", type:"gloss", article:"TPU4004",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu4004-2.jpg", description:"OVERSALL Liquid Metallic Jedi Pink."
},
{
  id:"oversall-tpu4005", collection:"oversall",
  name:"Liquid Metallic Logan Berry", type:"gloss", article:"TPU4005",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu4005-3.jpg", description:"OVERSALL Liquid Metallic Logan Berry."
},
{
  id:"oversall-tpu4006", collection:"oversall",
  name:"Liquid Metallic Cherry Red", type:"gloss", article:"TPU4006",
  color:"Red", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9567-600x600.webp", description:"OVERSALL Liquid Metallic Cherry Red."
},
{
  id:"oversall-tpu4007", collection:"oversall",
  name:"Liquid Metallic Purple", type:"gloss", article:"TPU4007",
  color:"Purple", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9571-1-600x600.webp", description:"OVERSALL Liquid Metallic Purple."
},
{
  id:"oversall-tpu4008", collection:"oversall",
  name:"Liquid Metallic Cangling Green", type:"gloss", article:"TPU4008",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9538-600x600.webp", description:"OVERSALL Liquid Metallic Cangling Green."
},
{
  id:"oversall-tpu4009", collection:"oversall",
  name:"Liquid Metallic Grace Green", type:"gloss", article:"TPU4009",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9507-600x600.webp", description:"OVERSALL Liquid Metallic Grace Green."
},
// OVERSALL — партия 7 (50 позиций)
{
  id:"oversall-tpu4010", collection:"oversall",
  name:"Liquid Metallic Stratosphere Blue", type:"gloss", article:"TPU4010",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9526-1-600x600.webp", description:"OVERSALL Liquid Metallic Stratosphere Blue."
},
{
  id:"oversall-tpu4011", collection:"oversall",
  name:"Liquid Metallic Interstellar Blue", type:"gloss", article:"TPU4011",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/10/tpu4011-2.jpg", description:"OVERSALL Liquid Metallic Interstellar Blue."
},
{
  id:"oversall-tpu4012", collection:"oversall",
  name:"Liquid Metallic Tungsten Blue", type:"gloss", article:"TPU4012",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9532-600x600.webp", description:"OVERSALL Liquid Metallic Tungsten Blue."
},
{
  id:"oversall-tpu4013", collection:"oversall",
  name:"Liquid Metallic Grayish Blue", type:"gloss", article:"TPU4013",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9531-1-600x600.webp", description:"OVERSALL Liquid Metallic Grayish Blue."
},
{
  id:"oversall-tpu4014", collection:"oversall",
  name:"Liquid Metallic Somato Blue", type:"gloss", article:"TPU4014",
  color:"Blue", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9536-600x600.webp", description:"OVERSALL Liquid Metallic Somato Blue."
},
{
  id:"oversall-tpu4015", collection:"oversall",
  name:"Liquid Metallic High-grade Gray", type:"gloss", article:"TPU4015",
  color:"Silver", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9530-1-600x600.webp", description:"OVERSALL Liquid Metallic High-grade Gray."
},
{
  id:"oversall-tpu4016", collection:"oversall",
  name:"Liquid Metallic Ebony Gray", type:"gloss", article:"TPU4016",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9535-1-600x600.webp", description:"OVERSALL Liquid Metallic Ebony Gray."
},
{
  id:"oversall-tpu4017", collection:"oversall",
  name:"Liquid Aluminum Mercury", type:"gloss", article:"TPU4017",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9537-600x600.webp", description:"OVERSALL Liquid Aluminum Mercury."
},
{
  id:"oversall-tpu4018", collection:"oversall",
  name:"Liquid Metallic Titanium Silver", type:"gloss", article:"TPU4018",
  color:"Silver", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9496-3-600x600.webp", description:"OVERSALL Liquid Metallic Titanium Silver."
},
{
  id:"oversall-tpu4019", collection:"oversall",
  name:"Liquid Metallic Tungsten Steel", type:"gloss", article:"TPU4019",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9581-600x600.webp", description:"OVERSALL Liquid Metallic Tungsten Steel."
},
{
  id:"oversall-tpu4020", collection:"oversall",
  name:"Liquid Metallic Bronze", type:"gloss", article:"TPU4020",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9550-600x600.webp", description:"OVERSALL Liquid Metallic Bronze."
},
{
  id:"oversall-tpu4021", collection:"oversall",
  name:"Liquid Metallic Coffee Gray", type:"gloss", article:"TPU4021",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9637-600x600.webp", description:"OVERSALL Liquid Metallic Coffee Gray."
},
{
  id:"oversall-tpu4022", collection:"oversall",
  name:"Liquid Metallic Titanium Gray", type:"gloss", article:"TPU4022",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9559-1-600x600.webp", description:"OVERSALL Liquid Metallic Titanium Gray."
},
{
  id:"oversall-tpu4023", collection:"oversall",
  name:"Liquid Metallic Gun Gray", type:"gloss", article:"TPU4023",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9530-2-600x600.webp", description:"OVERSALL Liquid Metallic Gun Gray."
},
{
  id:"oversall-tpu4024", collection:"oversall",
  name:"Liquid Metallic Black", type:"gloss", article:"TPU4024",
  color:"Black", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9575-600x600.webp", description:"OVERSALL Liquid Metallic Black."
},
{
  id:"oversall-tpu4025", collection:"oversall",
  name:"Liquid Dark Silver", type:"gloss", article:"TPU4025",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9562-600x600.webp", description:"OVERSALL Liquid Dark Silver."
},
{
  id:"oversall-tpu4027", collection:"oversall",
  name:"Liquid Metal Deep Gray", type:"gloss", article:"TPU4027",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9582-600x600.webp", description:"OVERSALL Liquid Metal Deep Gray."
},
{
  id:"oversall-tpu4026", collection:"oversall",
  name:"Liquid Metal Agate Green", type:"gloss", article:"TPU4026",
  color:"Green", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9561-600x600.webp", description:"OVERSALL Liquid Metal Deep Agate Green."
},
{
  id:"oversall-tpu4028", collection:"oversall",
  name:"Liquid Metal Star Silver", type:"gloss", article:"TPU4028",
  color:"Gray", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9639-600x600.webp", description:"OVERSALL Liquid Metal Star Silver."
},
{
  id:"oversall-tpu4029", collection:"oversall",
  name:"Liquid Shadow Gold", type:"gloss", article:"TPU4029",
  color:"Gold", finish:"Глянец, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/06/tpu4029-1.jpg", description:"OVERSALL Liquid Shadow Gold."
},
{
  id:"oversall-tpu5001", collection:"oversall",
  name:"Matte Desert Yellow", type:"matte", article:"TPU5001",
  color:"Beige", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9664-600x600.webp", description:"OVERSALL Matte Desert Yellow."
},
{
  id:"oversall-tpu5002", collection:"oversall",
  name:"Matte AMG Desert Yellow", type:"matte", article:"TPU5002",
  color:"Beige", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5002-2-768x1024.jpg", description:"OVERSALL Matte AMG Desert Yellow."
},
{
  id:"oversall-tpu5003", collection:"oversall",
  name:"Matte Magic Flame Brazilian Green", type:"matte", article:"TPU5003",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5003-3-768x576.jpg", description:"OVERSALL Matte Magic Flame Brazilian Green."
},
{
  id:"oversall-tpu5004", collection:"oversall",
  name:"Matte Capri Grayish Purple", type:"matte", article:"TPU5004",
  color:"Purple", finish:"Мат, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9620-600x600.webp", description:"OVERSALL Matte Capri Grayish Purple."
},
{
  id:"oversall-tpu5005", collection:"oversall",
  name:"Ultra-Matte Electroplate Purple", type:"satin", article:"TPU5005",
  color:"Red", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5005-2-768x576.jpg", description:"OVERSALL Ultra-Matte Electroplate Purple."
},
{
  id:"oversall-tpu5006", collection:"oversall",
  name:"Matte Alexander Silver", type:"matte", article:"TPU5006",
  color:"Silver", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5006-2-576x1024.jpg", description:"OVERSALL Matte Alexander Silver."
},
{
  id:"oversall-tpu5008", collection:"oversall",
  name:"Matte Liquid Metallic Somato Blue", type:"matte", article:"TPU5008",
  color:"Blue", finish:"Мат, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9736-600x600.webp", description:"OVERSALL Matte Liquid Metallic Somato Blue."
},
{
  id:"oversall-tpu5009", collection:"oversall",
  name:"Satin Liquid Metallic Star Silver", type:"satin", article:"TPU5009",
  color:"Silver", finish:"Сатин, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5009-3-768x1024.jpg", description:"OVERSALL Satin Liquid Metallic Star Silver."
},
{
  id:"oversall-tpu5010", collection:"oversall",
  name:"Matte Blue Charm Gold", type:"matte", article:"TPU5010",
  color:"Gold", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/5010-600x825.jpg", description:"OVERSALL Matte Blue Charm Gold."
},
{
  id:"oversall-tpu5011", collection:"oversall",
  name:"Matte Sports Yellow", type:"matte", article:"TPU5011",
  color:"Yellow", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5011-3-600x600.jpg", description:"OVERSALL Matte Sports Yellow."
},
{
  id:"oversall-tpu5012", collection:"oversall",
  name:"Matte Shining Orange", type:"matte", article:"TPU5012",
  color:"Orange", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2026/12/IMG_9701-600x600.webp", description:"OVERSALL Matte Shining Orange."
},
{
  id:"oversall-tpu5013", collection:"oversall",
  name:"Matte Fantasy Grayish Green", type:"matte", article:"TPU5013",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5013-3-576x1024.jpg", description:"OVERSALL Matte Fantasy Grayish Green."
},
{
  id:"oversall-tpu5014", collection:"oversall",
  name:"Matte Mysterious Green", type:"matte", article:"TPU5014",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5014-2-600x600.jpg", description:"OVERSALL Matte Mysterious Green."
},
{
  id:"oversall-tpu5015", collection:"oversall",
  name:"Matte Shark Gray", type:"matte", article:"TPU5015",
  color:"Gray", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5015-5.jpg", description:"OVERSALL Matte Shark Gray."
},
{
  id:"oversall-tpu5016", collection:"oversall",
  name:"Matte Metal Space Gray", type:"matte", article:"TPU5016",
  color:"Gray", finish:"Мат, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5016-2-600x600.jpg", description:"OVERSALL Matte Metal Space Gray."
},
{
  id:"oversall-tpu5017", collection:"oversall",
  name:"Matte Purple Mist Silver", type:"matte", article:"TPU5017",
  color:"Purple", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"chameleon", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5017-5.jpg", description:"OVERSALL Matte Purple Mist Silver."
},
{
  id:"oversall-tpu5018", collection:"oversall",
  name:"Satin Liquid Metallic Blue", type:"satin", article:"TPU5018",
  color:"Blue", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"liquid-metallic", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5018-3-768x576.jpg", description:"OVERSALL Satin Liquid Metallic Blue."
},
{
  id:"oversall-tpu5019", collection:"oversall",
  name:"Matte Black Phantom Blue", type:"matte", article:"TPU5019",
  color:"Blue", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5019-2-768x432.jpg", description:"OVERSALL Matte Black Phantom Blue."
},
{
  id:"oversall-tpu5020", collection:"oversall",
  name:"Matte Midnight Black", type:"matte", article:"TPU5020",
  color:"Black", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5020-2-768x1024.jpg", description:"OVERSALL Matte Midnight Black."
},
{
  id:"oversall-tpu5021", collection:"oversall",
  name:"Matte Deep Gray", type:"matte", article:"TPU5021",
  color:"Gray", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"https://vinyl-plus.ru/wp-content/uploads/2025/07/tpu5021-2-768x512.jpg", description:"OVERSALL Matte Deep Gray."
},
{
  id:"oversall-tpu5022", collection:"oversall",
  name:"Satin Ceramic White", type:"satin", article:"TPU5022",
  color:"White", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Ceramic White."
},
{
  id:"oversall-tpu5023", collection:"oversall",
  name:"Matte Mineral White", type:"matte", article:"TPU5023",
  color:"White", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Mineral White."
},
{
  id:"oversall-tpu5024", collection:"oversall",
  name:"Matte Dawning White", type:"matte", article:"TPU5024",
  color:"White", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Dawning White."
},
{
  id:"oversall-tpu5025", collection:"oversall",
  name:"Satin Aluminum Mercury", type:"satin", article:"TPU5025",
  color:"Gray", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Aluminum Mercury."
},
{
  id:"oversall-tpu5026", collection:"oversall",
  name:"Matte Electroplated Tungsten Steel", type:"matte", article:"TPU5026",
  color:"Gray", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Electroplated Tungsten Steel."
},
{
  id:"oversall-tpu5027", collection:"oversall",
  name:"Matte Dark Silver", type:"matte", article:"TPU5027",
  color:"Gray", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Dark Silver."
},
{
  id:"oversall-tpu5028", collection:"oversall",
  name:"Satin Liquid Metallic Silver", type:"satin", article:"TPU5028",
  color:"Silver", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Liquid Metallic Silver."
},
{
  id:"oversall-tpu5029", collection:"oversall",
  name:"Matte Grayish Brown", type:"matte", article:"TPU5029",
  color:"Beige", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Grayish Brown."
},
{
  id:"oversall-tpu5030", collection:"oversall",
  name:"Satin Gold Green", type:"satin", article:"TPU5030",
  color:"Green", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Gold Green."
},
{
  id:"oversall-tpu5031", collection:"oversall",
  name:"Matte Liquid Combat Green", type:"matte", article:"TPU5031",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Liquid Combat Green."
},
{
  id:"oversall-tpu5032", collection:"oversall",
  name:"Satin Twilight Gold", type:"satin", article:"TPU5032",
  color:"Gold", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Twilight Gold."
},
{
  id:"oversall-tpu5033", collection:"oversall",
  name:"Satin Liquid Metallic Bronze", type:"satin", article:"TPU5033",
  color:"Gold", finish:"Сатин, Металлик",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Liquid Metallic Bronze."
},
{
  id:"oversall-tpu5034", collection:"oversall",
  name:"Satin Khaki Green", type:"matte", article:"TPU5034",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Khaki Green."
},
{
  id:"oversall-tpu5035", collection:"oversall",
  name:"Satin Army Green", type:"satin", article:"TPU5035",
  color:"Green", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Army Green."
},
{
  id:"oversall-tpu5036", collection:"oversall",
  name:"Matte Ghost Metallic Dark Green", type:"matte", article:"TPU5036",
  color:"Green", finish:"Мат",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Matte Ghost Metallic Dark Green."
},
{
  id:"oversall-tpu5037", collection:"oversall",
  name:"Satin Venom Green", type:"satin", article:"TPU5037",
  color:"Green", finish:"Сатин",
  thickness:"", roll:"1,52 × 15 м", material:"Полиуретан TPU",
  line:"", image:"", description:"OVERSALL Satin Venom Green."
},
  // ------------------------------------------
// 2.2.4. CARLAS
// ------------------------------------------
  {
  id:"carlas-charcoal-gray",
  collection:"carlas",
  name:"CARLAS Charcoal Gray",
  type:"color",
  article:"CLS-TPU5507D",
  color:"Charcoal Gray",
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6134-6234-4637-b564-636439316633/d8056f30397829ac1908c48efc0e8540.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-limerock-grey",
  collection:"carlas",
  name:"CARLAS Limerock Grey",
  type:"color",
  article:"CLS-TPU5507Q",
  color:"Limerock Grey",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6537-3532-4164-a161-353063626532/efcfb6f0a38cbe5ce15ad9920af109fd.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-porsche-urban-bamboo",
  collection:"carlas",
  name:"CARLAS Porsche Urban Bamboo",
  type:"color",
  article:"CLS-TPU5304C",
  color:"Porsche Urban Bamboo",
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6239-3538-4233-a432-343135333763/98e594e2975464c68e41c44274a341e5.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-murky-forest",
  collection:"carlas",
  name:"CARLAS Murky Forest",
  type:"color",
  article:"CLS-TPU5504P",
  color:"Murky Forest",
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3032-3863-4061-a266-313236663437/737e1c168b045f58b9efb43602864904.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-black-flash-green",
  collection:"carlas",
  name:"CARLAS Black Fash Green",
  type:"color",
  article:"CLS-TPU6604Z",
  color:"Black Fash Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6362-3935-4064-a164-396333313237/dd2281810b36dd988599de2abc2681d4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность.Flash."
},
{
  id:"carlas-black-plum",
  collection:"carlas",
  name:"CARLAS Black Plum",
  type:"color",
  article:"CLS-TPU5501Q",
  color:"Black Plum",
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Глянец",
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
  finish:"Глянец",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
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
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6661-3461-4739-b535-623464383865/TPU_Tesla_Forest_Gre.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tesla-metallic-glacier-blue",
  collection:"carlas",
  name:"CARLAS Tesla Metallic Glacier Blue",
  type:"color",
  article:"CLS-TPU5305C",
  color:"Tesla Metallic Glacier Blue",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6435-3566-4338-a137-303430363534/TPU_Tesla_Metallic_G.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tiffany-charm-purple",
  collection:"carlas",
  name:"CARLAS Tiffany Charm Purple",
  type:"color",
  article:"CLS-TPU0520",
  color:"Tiffany Charm Purple",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6336-6634-4365-a538-613832623532/990b1983d87cdef7210578506960458d.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-brilliant-magenta",
  collection:"carlas",
  name:"CARLAS Brilliant Magenta",
  type:"color",
  article:"CLS-TPU5301",
  color:"Brilliant Magenta",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3533-3762-4233-a532-363762306466/f889fbcb121cfb921c53fe70ea296ef5.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-snowy-mountain-white",
  collection:"carlas",
  name:"CARLAS Snowy Mountain White",
  type:"color",
  article:"CLS-TPU5309",
  color:"Snowy Mountain White",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6363-6333-4037-a633-346638663761/7b7b6c3689c972cabe6a49910f178104.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-metallic-sunstone-orange",
  collection:"carlas",
  name:"CARLAS Metallic Sunstone Orange",
  type:"color",
  article:"CLS-TPU5312D",
  color:"Metallic Sunstone Orange",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3031-3964-4330-a536-366364323061/0ceb58e0c4ee39d5d4796a15b19e87dd.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-root-beer-bronze",
  collection:"carlas",
  name:"CARLAS Root Beer Bronze",
  type:"color",
  article:"CLS-TPU5325",
  color:"Root Beer Bronze",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3635-6261-4433-b665-653963653638/b4ae93b0932eca4ac46ae1adcae42c89.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-kaqi-blue-ashes",
  collection:"carlas",
  name:"CARLAS Kaqi Blue Ashes",
  type:"color",
  article:"CLS-TPU5503L",
  color:"Kaqi Blue Ashes",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3365-3266-4634-b965-303236353364/221b4b58497e4306aeae52dd1e922d02.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-towering-green",
  collection:"carlas",
  name:"CARLAS Towering Green",
  type:"color",
  article:"CLS-TPU5504C",
  color:"Towering Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3833-3661-4436-a433-393938353433/23b86cc60a4f1de4c8766f980cad557c.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-martin-turquoise",
  collection:"carlas",
  name:"CARLAS Martin Turquoise",
  type:"color",
  article:"CLS-TPU5504S",
  color:"Martin Turquoise",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6461-3931-4239-b265-383432326239/2310e09e4d3ee443ec8a0b5aa3db86c2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон"
},
{
  id:"carlas-urban-green",
  collection:"carlas",
  name:"CARLAS Urban Green",
  type:"color",
  article:"CLS-TPU5504Z",
  color:"Urban Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3134-3132-4737-b234-396630633132/dad47992d91115e7498a056d91f4ba8a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-atlantis",
  collection:"carlas",
  name:"CARLAS Atlantis",
  type:"color",
  article:"CLS-TPU5505",
  color:"Atlantis",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3134-3764-4630-b332-623062306334/4860b72ed1f0f6bb38cc59c66ee91a46.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-mordant-blue",
  collection:"carlas",
  name:"CARLAS Mordant Blue",
  type:"color",
  article:"CLS-TPU5505B",
  color:"Mordant Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3330-3566-4264-b430-633132373836/05ae978b6b01af99a9393542057de15f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-daytona-beach-blue",
  collection:"carlas",
  name:"CARLAS Daytona Beach Blue",
  type:"color",
  article:"CLS-TPU5505C",
  color:"Daytona Beach Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3834-3161-4862-a666-376430633564/10e51f376358ebbea8782ac193167dfe.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tiffany-blue",
  collection:"carlas",
  name:"CARLAS Tiffany Blue",
  type:"color",
  article:"CLS-TPU5505F",
  color:"Tiffany Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3937-6133-4935-b639-316664646531/ce0776289ef33d49d42623617e43ef5a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-danshilan-blue",
  collection:"carlas",
  name:"CARLAS Danshilan Blue",
  type:"color",
  article:"CLS-TPU5505Q",
  color:"Danshilan Blue",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3630-3937-4038-b732-623765336364/90e98acf740d8e570f1c732e34e064a4.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-meissen-blue",
  collection:"carlas",
  name:"CARLAS Meissen Blue",
  type:"color",
  article:"CLS-TPU5505R",
  color:"Meissen Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6461-6538-4334-b134-646664336536/5c8f8518ddb77cf7c9a77dd7e6d0054d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-ice-snow-blue",
  collection:"carlas",
  name:"CARLAS Ice-Snow Blue",
  type:"color",
  article:"CLS-TPU5505Y",
  color:"Ice-Snow Blue",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3562-3063-4264-a530-336139333032/6632b8a89a77ff751adc86962c76182d.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-brooklyn-grey",
  collection:"carlas",
  name:"CARLAS Brooklyn Grey",
  type:"color",
  article:"CLS-TPU5507B",
  color:"Brooklyn Grey",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3931-6433-4931-a463-646232303562/7f4a0805c6cf521c86cc40611b723a72.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-berliner-ash",
  collection:"carlas",
  name:"CARLAS Berliner Ash",
  type:"color",
  article:"CLS-TPU5507E",
  color:"Berliner Ash",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3931-3430-4334-b036-613337303130/ca9abf7688e93edb681a1c5189b5b860.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-sports-gray",
  collection:"carlas",
  name:"CARLAS Porsche Sports Gray",
  type:"color",
  article:"CLS-TPU5507R",
  color:"Porsche Sports Gray",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3732-6333-4536-b332-396230626535/82da5f560c7ba15a126ae0a4973aee4a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-cappuccino-gray",
  collection:"carlas",
  name:"CARLAS Cappuccino Gray",
  type:"color",
  article:"CLS-TPU5507W",
  color:"Cappuccino Gray",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6336-3233-4162-b437-363763336538/d4ef59cbdcc44916873f03472342294a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-chinchilla-grey",
  collection:"carlas",
  name:"CARLAS Chinchilla Grey",
  type:"color",
  article:"CLS-TPU5507Y",
  color:"Chinchilla Grey",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3633-6562-4831-a661-323265623765/18088746fa3d8f6234b2b6a602da87a0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-delicate-white",
  collection:"carlas",
  name:"CARLAS Porsche Delicate White",
  type:"color",
  article:"CLS-TPU5509L",
  color:"Porsche Delicate White",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6236-3066-4765-a435-343339343739/39d3a565ec7703ee33b621406ffdac03.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-diabolo-ross",
  collection:"carlas",
  name:"CARLAS Diablo Ross",
  type:"color",
  article:"CLS-TPU5512Y",
  color:"Diablo Ross",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6266-3834-4535-b966-613965623533/ebc0fafb694abf9ecd3f0af5fee3e37f.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-mirror-sky-blue",
  collection:"carlas",
  name:"CARLAS Mirror Sky Pink",
  type:"color",
  article:"CLS-TPU5513K",
  color:"Mirror Sky Pink",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3930-3534-4162-a131-313564313663/ec37fea6d76b2b65e531080025840f33.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-gt-purple",
  collection:"carlas",
  name:"CARLAS GT Purple",
  type:"color",
  article:"CLS-TPU5520",
  color:"GT Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6564-3138-4139-b932-393962343534/3c58f0b431ab89503e55445bcf602f99.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-porsche-quartz-brown",
  collection:"carlas",
  name:"CARLAS Porsche Quartz Brown",
  type:"color",
  article:"CLS-TPU5525",
  color:"Porsche Quartz Brown",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3230-3531-4563-b166-396666636438/ee1d069be50e735dfd35ff72335f56f8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-midnight-emerald",
  collection:"carlas",
  name:"CARLAS Midnight Emerald",
  type:"color",
  article:"CLS-TPU5504A",
  color:"Midnight Emerald",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3366-3165-4038-a633-663763393332/e7bc2028eb2b2d0aee71c43e17a74616.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-darker-ferrari-red",
  collection:"carlas",
  name:"CARLAS Darker Ferrari Red",
  type:"color",
  article:"CLS-TPU5501R",
  color:"Darker Ferrari Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3135-6361-4331-a636-633937613733/1465947a354b7796fbbbb8369c9acb82.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-tesla-slippery-lime",
  collection:"carlas",
  name:"CARLAS Tesla Slippery Lime",
  type:"color",
  article:"CLS-TPU5307H",
  color:"Tesla Slippery Lime",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3431-3934-4365-a163-373034343265/29d40da0115f73f70766a62298f72a42.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-victoria-purple",
  collection:"carlas",
  name:"CARLAS Victoria Purple",
  type:"color",
  article:"CLS-TPU5520W",
  color:"Victoria Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6163-6231-4935-b738-663438326365/59aace14b4deae6a1f42303923b2ff15.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-pepper-white",
  collection:"carlas",
  name:"CARLAS Pepper White",
  type:"color",
  article:"CLS-TPU5509H",
  color:"Pepper White",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3931-3535-4433-b964-633264633038/9c7c620abcad06986980d5b63c08fd2c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-santorini-blue",
  collection:"carlas",
  name:"CARLAS Santorini Blue",
  type:"color",
  article:"CLS-TPU5505N",
  color:"Santorini Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6666-6464-4864-a139-333165396231/ca3ac2d5a2b3961cd12db134b64abc2e.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-frozen-gray-lily",
  collection:"carlas",
  name:"CARLAS Frozen Gray Lily",
  type:"color",
  article:"CLS-TPUM3309",
  color:"Frozen Gray Lily",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3130-3965-4236-a661-616264343934/6ac97d8ea1e0b26a31267fa7da74306d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-glow-in-te-dark-red",
  collection:"carlas",
  name:"CARLAS Glow-in-the-Dark Red",
  type:"color",
  article:"CLS-TPU9901",
  color:"Glow-in-the-Dark Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3739-3633-4131-a165-383831643739/816a56468cdbece328d60403fa705066.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-glow-in-the-dark-green",
  collection:"carlas",
  name:"CARLAS Glow in the dark Green",
  type:"color",
  article:"CLS-TPU9904",
  color:"Glow in the dark Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6563-3362-4562-b336-333533393033/08e4536c5ad567c8a16ec391bc1bc31f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-thawing-stratum-blue",
  collection:"carlas",
  name:"CARLAS Thawing Stratum Blue",
  type:"color",
  article:"CLS-TPU5505Z",
  color:"Thawing Stratum Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3066-3938-4565-a161-656333363462/f82aad528d469d25a7a7511368cc6a66.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-bamboo-green",
  collection:"carlas",
  name:"CARLAS Bamboo Green",
  type:"color",
  article:"CLS-TPU5504R",
  color:"Bamboo Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6537-6339-4336-b634-336361613865/4d9f22ee77b5fa0dbb83672eca1ff7b4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-verdant-green",
  collection:"carlas",
  name:"CARLAS Verdant Green",
  type:"color",
  article:"CLS-TPU5504T",
  color:"Verdant Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3365-3437-4166-b063-616161333235/58d1e9734773458d6be7ffde04b1529a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-steel-blue",
  collection:"carlas",
  name:"CARLAS Steel Blue",
  type:"color",
  article:"CLS-TPU5505G",
  color:"Steel Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6335-3137-4661-a530-303538643636/583dcd3fda890b24420ebc5356ed711c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-metallic-ultra-silver",
  collection:"carlas",
  name:"CARLAS Metallic Ultra Silver",
  type:"color",
  article:"CLS-TPU5308L",
  color:"Metallic Ultra Silver",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6362-3638-4635-b565-363662656266/1f36ffe52b0947535a998ddbbd0d2f6a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-metallic-gray-silver",
  collection:"carlas",
  name:"CARLAS Metallic Gray Silver",
  type:"color",
  article:"CLS-TPU5308S",
  color:"Metallic Gray Silver",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3539-3238-4638-a235-616135383865/61e37e9e741ecbb0d9201e847f677d94.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-shiny-golden-brown",
  collection:"carlas",
  name:"CARLAS Shiny Golden Brown",
  type:"color",
  article:"CLS-TPU5325Y",
  color:"Shiny Golden Brown",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3334-3731-4164-b134-643739353738/ce9c36739c7473846bc2ff91bf27582f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-matte-olive-green",
  collection:"carlas",
  name:"CARLAS Matte Olivie Green",
  type:"color",
  article:"CLS-TPUM5504D",
  color:"Matte Olivie Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3838-3431-4366-b162-343366356230/4ce1c74334ba71434bfc8b4f06555d7e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-jade-hairpin-charm-gold",
  collection:"carlas",
  name:"CARLAS Matte Jade Hairpin Charm Gold",
  type:"color",
  article:"CLS-TPUM8604Y",
  color:"Matte Jade Hairpin Charm Gold",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3266-6263-4066-b337-336136396463/TPU_Matte_Jade_Hairp.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-matte-metal-mint-green",
  collection:"carlas",
  name:"CARLAS Matte Metal Mint Green",
  type:"color",
  article:"CLS-TPUM5304H",
  color:"Matte Metal Mint Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6661-3064-4335-b961-653863346662/TPU_Matte_Metal_Mint.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-purple-haze-fairy",
  collection:"carlas",
  name:"CARLAS Matte Purple Haze Fairy",
  type:"color",
  article:"CLS-TPUM8620",
  color:"Matte Purple Haze Fairy",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3532-6339-4531-b864-326337313133/e0b9fdef2928e55fba5780f87c0ede40.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-amg-mountain-gray",
  collection:"carlas",
  name:"CARLAS AMG Mountain Gray",
  type:"color",
  article:"CLS-TPUAMG07",
  color:"AMG Mountain Gray",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3139-3535-4364-a561-343139396531/TPU-Matte-TPU-AMG-Mo.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-black-charm-red",
  collection:"carlas",
  name:"CARLAS Matte Black Charm Red",
  type:"color",
  article:"CLS-TPUM5501Y",
  color:"Matte Black Charm Red",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3637-3663-4434-a663-653637633632/TPU_Matte_TPU_Matte_.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-super-matte-green",
  collection:"carlas",
  name:"CARLAS Super Matte Green",
  type:"color",
  article:"CLS-TPUM04",
  color:"Super Matte Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6266-3633-4935-a436-666339633765/f3fb089096c7adde5d270c8ba83cd77e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-tesla-satin-rose-gold",
  collection:"carlas",
  name:"CARLAS Tesla Satin Rose Gold",
  type:"color",
  article:"CLS-TPUM5303",
  color:"Tesla Satin Rose Gold",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6565-3536-4337-b333-363835353234/TPU_Tesla_Satin_Rose.png",
  description:"Цветная полиуретановая плёнка CARLAS. Сатиновая поверхность."
},
{
  id:"carlas-frozen-black",
  collection:"carlas",
  name:"CARLAS Frozen Black",
  type:"color",
  article:"CLS-TPUM06",
  color:"Frozen Black",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3737-6465-4935-a633-333666393430/a3f40aca987dfccb5577f0bdb752b35a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-frozen-leaden-gray",
  collection:"carlas",
  name:"CARLAS Matte Frozen Leaden Gray",
  type:"color",
  article:"CLS-TPUM7107Q",
  color:"Matte Frozen Leaden Gray",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6561-3537-4432-a663-386565643434/d5c91ec97ba59f5ecbdf990f048c7cfb.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-frozen-white-silver",
  collection:"carlas",
  name:"CARLAS Matte Frozen White Silver",
  type:"color",
  article:"CLS-TPUM7107S",
  color:"Matte Frozen White Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3561-3036-4533-b062-633334363836/5ab325b86722822fad3470a7090c8a1b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-romanee-green",
  collection:"carlas",
  name:"CARLAS Matte Romanee Green",
  type:"color",
  article:"CLS-TPUM04",
  color:"Matte Romanee Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6535-3833-4035-b031-633765633462/312aa0972364e8cc73da14f1242a2ff2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-romanee-red",
  collection:"carlas",
  name:"CARLAS Matte Romanee Red",
  type:"color",
  article:"CLS-TPUM01",
  color:"Matte Romanee Red",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6564-3239-4239-b537-383265346331/c5ee2c56e10511666bf57911bd91cf5f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-liquid-white-silver",
  collection:"carlas",
  name:"CARLAS Liquid White Silver",
  type:"color",
  article:"CLS-TPU7107S",
  color:"Liquid White Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3132-6364-4538-b032-613664393735/6e807fb9a5d6d38fb6522f5fb7d7e9f7.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность."
},
{
  id:"carlas-matte-frozen-berry",
  collection:"carlas",
  name:"CARLAS Matte Frozen Berry",
  type:"color",
  article:"CLS-TPUM213",
  color:"Matte Frozen Berry",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3138-6638-4434-b238-653366646164/bc2c2e1d80de79fc46be35253ca0121f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-matte-phantom-lemon-yellow",
  collection:"carlas",
  name:"CARLAS Matte Phantom Lemon Yellow",
  type:"color",
  article:"CLS-TPUM5302N",
  color:"Matte Phantom Lemon Yellow",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6463-3237-4830-a638-663135643164/7dd59c210d6419b2b8cb2ee65cbd70a5.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Phantom"
},
{
  id:"carlas-black-purple",
  collection:"carlas",
  name:"CARLAS Black Purple",
  type:"color",
  article:"CLS-TPUM2006",
  color:"Black Purple",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3639-3361-4864-b037-333338303261/8fed9ed76cfacd708838e3e3757be88c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-matte-metallic-gray-silver",
  collection:"carlas",
  name:"CARLAS Matte Metallic Gray Silver",
  type:"color",
  article:"CLS-TPUM5308S",
  color:"Matte Metallic Gray Silver",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3736-6139-4830-a536-613061326164/1519a91cf056144685b96fea8e73b82b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-root-beer-bronze",
  collection:"carlas",
  name:"CARLAS Root Beer Bronze",
  type:"color",
  article:"CLS-TPUM5325",
  color:"Root Beer Bronze",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6262-3138-4233-b139-393134613436/6f06f55ce1658465f7b097992cb08881.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-carpi-purple",
  collection:"carlas",
  name:"CARLAS Capri Purple",
  type:"color",
  article:"CLS-TPUMKPL20",
  color:"Capri Purple",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6165-6337-4237-b336-356638386137/3ab34cfe1763cfa31ab7724d3a46e1c4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-romanee-dark-red",
  collection:"carlas",
  name:"CARLAS Romanee Dark Red",
  type:"color",
  article:"CLS-TPUMLM01D",
  color:"Romanee Dark Red",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6461-3164-4233-a364-306536363134/7bff29f421e9631810247b618a3e41d6.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-satin-chrome-black",
  collection:"carlas",
  name:"CARLAS Satin Chrome Black",
  type:"color",
  article:"CLS-TPULDM06",
  color:"Satin Chrome Black",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3637-3531-4639-b136-326665303331/18e3d61a522dccb33c298e34b56b5770.png",
  description:"Цветная полиуретановая плёнка CARLAS. Сатиновая поверхность. Хром."
},
{
  id:"carlas-satin-chrome-light-black",
  collection:"carlas",
  name:"CARLAS Satin Chrome Light Black",
  type:"color",
  article:"CLS-TPULDM06L",
  color:"Satin Chrome Light Black",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3062-3232-4033-b536-623864626533/7b0e4311f033d56544817c4036ad72ec.png",
  description:"Цветная полиуретановая плёнка CARLAS. Сатиновая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-chameleon-jialing-river-green",
  collection:"carlas",
  name:"CARLAS Matte Chrome Chameleon Jialing River Green",
  type:"color",
  article:"CLS-TPURM04",
  color:"Matte Chrome Chameleon Jialing River Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3865-3264-4662-a437-663564363536/1bf250a3da14844da9b39c5167294935.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон. Хром."
},
{
  id:"carlas-matte-chrome-chameleon-lilac",
  collection:"carlas",
  name:"CARLAS Matte Chrome Chameleon Lilac",
  type:"color",
  article:"CLS-TPURM20",
  color:"Matte Chrome Chameleon Lilac",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3738-3533-4137-b862-656461396538/7f8ca464c01ae63ef143bf6159bad2b8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон. Хром."
},
{
  id:"carlas-matte-chrome-metal-serenity-blue",
  collection:"carlas",
  name:"CARLAS Matte Chrome Metal Serenity Blue",
  type:"color",
  article:"CLS-TPUM7105N",
  color:"Matte Chrome Metal Serenity Blue",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3831-3466-4133-b466-333834666362/188368f29b8056f27fa58d595ca40967.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-liquid-metal-lotus-orange",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Lotus Orange",
  type:"color",
  article:"CLS-TPUM7112F",
  color:"Matte Liquid Metal Lotus Orange",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6336-6461-4435-b338-636233316464/45fd39af16fd70bd32c044ea77b8342c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность."
},
{
  id:"carlas-chrome-metal-grape-purple",
  collection:"carlas",
  name:"CARLAS Chrome Metal Grape Purple",
  type:"color",
  article:"CLS-TPU7120",
  color:"Chrome Metal Grape Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3339-6239-4934-b562-623339613761/39dc14e147244ec3f255deae4750e534.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-grey-silver",
  collection:"carlas",
  name:"CARLAS Matte Chrome Grey Silver",
  type:"color",
  article:"CLS-TPUMLD08S",
  color:"Matte Chrome Grey Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6535-3665-4132-a230-363561316131/a123d4184e4b0e18b0b7fa985a4c6271.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-metal-grape-purple",
  collection:"carlas",
  name:"CARLAS Matte Chrome Metal Grape Purple",
  type:"color",
  article:"CLS-TPUM7120",
  color:"Matte Chrome Metal Grape Purple",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3937-3736-4564-b433-626261326465/5037f3382b259d6aef12227418cf49c2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-chrome-metal-lotus-orange",
  collection:"carlas",
  name:"CARLAS Chrome Metal Lotus Orange",
  type:"color",
  article:"CLS-TPU7112F",
  color:"Chrome Metal Lotus Orange",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3532-3765-4136-b339-616663373732/3987a4027320e5314fa2bcf3a9b64651.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-metal-magenta",
  collection:"carlas",
  name:"CARLAS Matte Chrome Metal Magenta",
  type:"color",
  article:"CLS-TPUM7101Y",
  color:"Matte Chrome Metal Magenta",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3966-3138-4630-b565-393231393430/b3f3d352eb6deedcef7d93cffeb36fe2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-chrome-metal-serenity-black",
  collection:"carlas",
  name:"CARLAS Chrome Metal Serenity Black",
  type:"color",
  article:"CLS-TPU7105N",
  color:"Chrome Metal Serenity Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3231-3932-4434-b066-666138306666/26e1ca7cae1a8f543ea0ccda8690deea.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон. Хром."
},
{
  id:"carlas-matte-super-chrome-emerald-green",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Emerald Green",
  type:"color",
  article:"CLS-TPULDM04",
  color:"Matte Super Chrome Emerald Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6661-3637-4462-b834-323033643536/4dccb31878fc41b49e4cc22909005226.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-nile-blue",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Nile Blue",
  type:"color",
  article:"CLS-TPULDM05",
  color:"Matte Super Chrome Nile Blue",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6334-3834-4031-a564-343565643837/56167087bcc289a72da5bdb19bce1551.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-begonia-red",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Begonia Red",
  type:"color",
  article:"CLS-TPULDM01",
  color:"Matte Super Chrome Begonia Red",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3435-3937-4537-b835-306664343431/bf20225f28a645a8fc71d039548589b9.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-super-chrome-begonia-red",
  collection:"carlas",
  name:"CARLAS Super Chrome Begonia Red",
  type:"color",
  article:"CLS-TPULD01",
  color:"Super Chrome Begonia Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3861-3362-4238-a361-336634303732/TPU_Super_Chrome_Beg.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-emerald-green",
  collection:"carlas",
  name:"CARLAS Super Chrome Emerald Green",
  type:"color",
  article:"CLS-TPULD04",
  color:"Super Chrome Emerald Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6337-3635-4763-a161-343862663763/TPU_Super_Chrome_Eme.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-sunset-orange",
  collection:"carlas",
  name:"CARLAS Super Chrome Sunset Orange",
  type:"color",
  article:"CLS-TPULD12",
  color:"Super Chrome Sunset Orange",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3630-3431-4262-b637-353566366164/TPU_Super_Chrome_Sun.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-rose-gold",
  collection:"carlas",
  name:"CARLAS Super Chrome Rose Gold",
  type:"color",
  article:"CLS-TPULD02",
  color:"Super Chrome Rose Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3333-3063-4666-b065-383762346631/a6bca9e776e2db4757dbc65320f5c457.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-gold",
  collection:"carlas",
  name:"CARLAS Super Chrome Gold",
  type:"color",
  article:"CLS-TPULD03W",
  color:"Super Chrome Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3466-6665-4436-b433-653139363064/dd387c3a566e8fe7d4b7d5726b82bdc4.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-nile-blue",
  collection:"carlas",
  name:"CARLAS Super Chrome Nile Blue",
  type:"color",
  article:"CLS-TPULD05",
  color:"Super Chrome Nile Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3536-3731-4232-a431-613432323436/8bff73e63bf008d0d7e287d613e30b28.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-black",
  collection:"carlas",
  name:"CARLAS Super Chrome Black",
  type:"color",
  article:"CLS-TPULD06",
  color:"Super Chrome Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6637-3134-4362-a533-613263386464/753904aff936ffecc65472318d21c9af.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-light-black",
  collection:"carlas",
  name:"CARLAS Super Chrome Light Black",
  type:"color",
  article:"CLS-TPULD06L",
  color:"Super Chrome Light Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3936-6433-4337-b761-343236323930/c2d486c715544733afd1a69b5961dd15.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-glossy-chrome-bright-silver",
  collection:"carlas",
  name:"CARLAS Glossy Chrome Bright Silver",
  type:"color",
  article:"CLS-TPULD08L",
  color:"Glossy Chrome Bright Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3566-3938-4166-b532-643666646638/7beceb744a4e9f3f1eaa73f1c92e8d5b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-silver",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Silver",
  type:"color",
  article:"CLS-TPUMLD08L",
  color:"Matte Super Chrome Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6638-3337-4566-b431-386462646330/b827daf5c4281e0180072fd1774a0585.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-super-chrome-nicel-alloy",
  collection:"carlas",
  name:"CARLAS Super Chrome Nickel Alloy",
  type:"color",
  article:"CLS-TPULD03L",
  color:"Super Chrome Nickel Alloy",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6562-6239-4463-b330-386261386264/5ed41dbf8fd26c8d307ebc24f2426e8f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-metal-silver",
  collection:"carlas",
  name:"CARLAS Super Chrome Metal Silver",
  type:"color",
  article:"CLS-TPULD08",
  color:"Super Chrome Metal Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6631-3331-4438-b365-333661623965/af4d93f7f68615aa9cb44cb1becef2d0.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-satin-chrome-nickel-alloy",
  collection:"carlas",
  name:"CARLAS Satin Chrome Nickel Alloy",
  type:"color",
  article:"CLS-TPULDM03L",
  color:"Satin Chrome Nickel Alloy",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6530-3534-4030-a562-303333356234/f200f0b7d60a2e6da77444edab498d00.png",
  description:"Цветная полиуретановая плёнка CARLAS. Сатиновая поверхность. Хром."
},
{
  id:"carlas-satin-chrome-marigold-gold",
  collection:"carlas",
  name:"CARLAS Satin Chrome Marigold Gold",
  type:"color",
  article:"CLS-TPULDM03W",
  color:"Satin Chrome Marigold Gold",
  finish:"Сатин",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3237-3935-4239-b963-623530323931/cd93cb939039243d086857d59622cb61.png",
  description:"Цветная полиуретановая плёнка CARLAS. Сатиновая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-metal-emerald-green",
  collection:"carlas",
  name:"CARLAS Matte Chrome Metal Emerald Green",
  type:"color",
  article:"CLS-TPUM7104",
  color:"Matte Chrome Metal Emerald Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3466-3035-4666-b036-613430353032/2240431ebd1d89c4010d8d1aa1be1e9c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-chameleon-perfume-rose",
  collection:"carlas",
  name:"CARLAS Matte Chrome Chameleon Perfume Rose",
  type:"color",
  article:"CLS-TPURM02",
  color:"Matte Chrome Chameleon Perfume Rose",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3835-3538-4436-b933-376433373163/ad3dd8f0e8eb7538d8f7965d236b33d3.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон. Хром."
},
{
  id:"carlas-chrome-metal-emerald-green",
  collection:"carlas",
  name:"CARLAS Chrome Metal Emerald Green",
  type:"color",
  article:"CLS-TPU7104",
  color:"Chrome Metal Emerald Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3730-3465-4865-b766-623961383665/5bb1ccddf11b86979f3a168b651985cd.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-sunset-orange",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Sunset Orange",
  type:"color",
  article:"CLS-TPULDM12",
  color:"Matte Super Chrome Sunset Orange",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3532-3936-4933-b733-376130663634/7f4d797be891519a56c661ba1e9e2794.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-glossy-chrome-grey-silver",
  collection:"carlas",
  name:"CARLAS Glossy Chrome Grey Silver",
  type:"color",
  article:"CLS-TPULD08S",
  color:"Glossy Chrome Grey Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6463-3864-4065-b236-663364616162/fb71be0cf91203e60d9495f90a82249d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-pearl",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Pearl",
  type:"color",
  article:"CLS-TPULDM01L",
  color:"Matte Super Chrome Pearl",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3436-6338-4261-b735-636135326631/126ef64aa52f7e012247bd2b46c4113b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-smoke-green",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Smoke Green",
  type:"color",
  article:"CLS-TPULDM04R",
  color:"Matte Super Chrome Smoke Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3436-3732-4362-a263-616432643433/e8b71ae6c00ddfb64f0a83d22307e270.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-teal-green",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Teal Green",
  type:"color",
  article:"CLS-TPULDM04Y",
  color:"Matte Super Chrome Teal Green",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3665-3738-4239-b633-616263396166/7e985eaeec1ea71959998aa93c260898.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-rainbow-blue",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Rainbow Blue",
  type:"color",
  article:"CLS-TPULDM05D",
  color:"Matte Super Chrome Rainbow Blue",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3430-3166-4663-b133-373039303236/50fda5dac6f9d293262428f60a3dcad6.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон. Хром."
},
{
  id:"carlas-matte-super-chrome-metal-silver",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Metal Silver",
  type:"color",
  article:"CLS-TPULDM08",
  color:"Matte Super Chrome Metal Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3035-3438-4965-a162-613065313165/1352afe5b49ff0ee76e9bf88ae42971d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-sun-orange",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Sun Orange",
  type:"color",
  article:"CLS-TPULDM12N",
  color:"Matte Super Chrome Sun Orange",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3339-3337-4636-a465-343561306462/eb81fdedd8bad877f95d10abb30563b8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-pink",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Pink",
  type:"color",
  article:"CLS-TPULDM13",
  color:"Matte Super Chrome Pink",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3033-3732-4232-b739-613362656536/2552672c8ac9361c37f6cd6ba36ee574.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-lotus-root-pink",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Lotus Root Pink",
  type:"color",
  article:"CLS-TPULDM13R",
  color:"Matte Super Chrome Lotus Root Pink",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3239-6332-4763-b962-636632383530/74f37dd250fb9b90989aab0353c8c304.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-plum-purple",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Plum Purple",
  type:"color",
  article:"CLS-TPULDM20",
  color:"Matte Super Chrome Plum Purple",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3364-6230-4861-b636-663966663232/348df76785abb74bf364d1ba058300b0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-matte-super-chrome-chestnut-brown",
  collection:"carlas",
  name:"CARLAS Matte Super Chrome Chestnut Brown",
  type:"color",
  article:"CLS-TPULDM25",
  color:"Matte Super Chrome Chestnut Brown",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3864-6530-4638-a363-333961636665/de584d47a99d0ed2f9bd6bf88f642081.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-super-chrome-rainbow-blue",
  collection:"carlas",
  name:"CARLAS Super Chrome Rainbow Blue",
  type:"color",
  article:"CLS-TPULD05D",
  color:"Super Chrome Rainbow Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3337-6439-4531-a663-343633376561/6f75ce5a2ca6f0c7869df4f8e9b64e87.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-super-chrome-brushed-silver",
  collection:"carlas",
  name:"CARLAS Super Chrome Brushed Silver",
  type:"color",
  article:"CLS-TPULS08",
  color:"Super Chrome Brushed Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3238-3662-4335-a662-306465343364/e85d737f4cd82ad6e6eea1115f6b8873.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-matte-chrome-metal-chromium-nickel-alloy",
  collection:"carlas",
  name:"CARLAS Chrome Metal Chromium Nickel Alloy",
  type:"color",
  article:"CLS-TPUM7103L",
  color:"Chrome Metal Chromium Nickel Alloy",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3461-6364-4332-a335-376533373265/8594a09c5620c7201e113f3364e7e414.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хром."
},
{
  id:"carlas-chrome-metal-chromium-nickel-alloy",
  collection:"carlas",
  name:"CARLAS Chrome Metal Chromium Nickel Alloy",
  type:"color",
  article:"CLS-TPU7103L",
  color:"Chrome Metal Chromium Nickel Alloy",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3832-3436-4563-b865-666235653935/9a6ead9996edd6927a6e3257f762165b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-chrome-brushed-silver-printable",
  collection:"carlas",
  name:"CARLAS Chrome Brushed Silver Printable",
  type:"color",
  article:"CLS-TPULS150",
  color:"Chrome Brushed Silver Printable",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3436-3438-4162-a635-613038373564/e5e8dc03c0ca4adf5ba162ec02ab895e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хром."
},
{
  id:"carlas-laser-black",
  collection:"carlas",
  name:"CARLAS Laser Black",
  type:"color",
  article:"CLS-TPU2606D",
  color:"Laser Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3034-3136-4164-a637-656634636331/a5953150a859b3f6578c5fe6df4b3404.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-matte-purple-gold",
  collection:"carlas",
  name:"CARLAS Matte Purple/Gold",
  type:"color",
  article:"CLS-TPUM8620E",
  color:"Matte Purple/Gold",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3037-3630-4864-b565-363634373939/b60166d73a886390d2e29ac4ed02a9d5.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-matte-brilliant-chameleon",
  collection:"carlas",
  name:"CARLAS Matte Brilliant Chameleon",
  type:"color",
  article:"CLS-SMBT09",
  color:"Matte Brilliant Chameleon",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3936-6137-4535-b037-386438643730/8418c3c720fe16817373b899f23b9174.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-matte-green-gold",
  collection:"carlas",
  name:"CARLAS Matte Green/Gold",
  type:"color",
  article:"CLS-TPUM8604E",
  color:"Matte Green/Gold",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6461-6534-4631-b165-613733333635/beb7f0aae1cc4c2a0dd1896b3536c41a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-diamond-silver",
  collection:"carlas",
  name:"CARLAS Diamond Silver",
  type:"color",
  article:"CLS-TPU8136",
  color:"Diamond Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3464-6532-4937-b933-363464383062/48c3f1c96826aeddb9f9f54dbe969130.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-laser-white",
  collection:"carlas",
  name:"CARLAS Laser White",
  type:"color",
  article:"CLS-TPU2609",
  color:"Laser White",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3136-3634-4361-b031-353965653961/e4717171f348080112283ca5e2ddd077.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-rainbow-emerald-blue",
  collection:"carlas",
  name:"CARLAS Rainbow Emerald Blue",
  type:"color",
  article:"CLS-TPU2605",
  color:"Rainbow Emerald Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6537-6565-4137-a138-643733656461/38336ce3f72983f99ad3a8b14b46da5b.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-phantom-gold-green",
  collection:"carlas",
  name:"CARLAS 3D Phantom Gold-Green",
  type:"color",
  article:"CLS-TPU0304",
  color:"3D Phantom Gold-Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6366-6337-4331-b633-666539653833/b1c3d721bbd6eab81a54212624e27026.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-green-blue-purple",
  collection:"carlas",
  name:"CARLAS 3D Phantom Green Blue Purple",
  type:"color",
  article:"CLS-TPU0420",
  color:"3D Phantom Green Blue Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6235-3634-4233-b237-303839393066/aa738d62a6421e14a5537cbfa161b642.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-blue-black",
  collection:"carlas",
  name:"CARLAS 3D Phantom Blue-Black",
  type:"color",
  article:"CLS-TPU0506",
  color:"3D Phantom Blue-Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6664-3333-4238-b366-646564653962/db5a1d0feec0064efacb0000c9d46e43.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-silver-gray",
  collection:"carlas",
  name:"CARLAS 3D Phantom Silver Gray",
  type:"color",
  article:"CLS-TPU0807",
  color:"3D Phantom Silver Gray",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3532-3338-4265-b630-353631393736/849162f070539d1f0bae2e07aa839483.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-white-flash-green",
  collection:"carlas",
  name:"CARLAS White Flash Green",
  type:"color",
  article:"CLS-TPU6604",
  color:"White Flash Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6266-3066-4533-b865-393433373031/TPU_White_Flash_Gree.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Flash."
},
{
  id:"carlas-black-flash-gold",
  collection:"carlas",
  name:"CARLAS Black Flash Gold",
  type:"color",
  article:"CLS-TPU6606F",
  color:"Black Flash Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6363-6432-4537-b237-653765353333/TPU_Black_Flash_Gold.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Flash."
},
{
  id:"carlas-black-flash-purple",
  collection:"carlas",
  name:"CARLAS Black Flash Purple",
  type:"color",
  article:"CLS-TPU6620Z",
  color:"Black Flash Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3638-6566-4465-b131-376330306136/TPU_Black_Flash_Purp.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Flash."
},
{
  id:"carlas-change-mountain-green",
  collection:"carlas",
  name:"CARLAS Change Mountain Green",
  type:"color",
  article:"CLS-TPU8604S",
  color:"Change Mountain Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3866-3365-4234-b562-633932633663/aea516549b9d11b64e36ff5f11ea15d8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-diamond-gold-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Gold Sparkle",
  type:"color",
  article:"CLS-TPU8802",
  color:"Diamond Gold Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3963-3935-4764-b966-646564333436/cbccb6a09a05c7100e7394f8ac0f1368.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-white-to-gold",
  collection:"carlas",
  name:"CARLAS Diamond White To Gold",
  type:"color",
  article:"CLS-TPU5602",
  color:"Diamond White To Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3431-3336-4262-b935-393162313731/TPU_Diamond_White_to.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-white-to-pink",
  collection:"carlas",
  name:"CARLAS Diamond White To Pink",
  type:"color",
  article:"CLS-TPU5613",
  color:"Diamond White To Pink",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild6565-6266-4466-b131-616664323266/TPU_Diamond_White_to.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-matte-rainbow-laser-silver",
  collection:"carlas",
  name:"CARLAS Matte Rainbow Laser Silver",
  type:"color",
  article:"CLS-TPUM2608",
  color:"Matte Rainbow Laser Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3434-3862-4165-b030-363831623063/93727182b3e028c59b0aeb488691b943.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Хамелеон."
},
{
  id:"carlas-phantom-lemon-yellow",
  collection:"carlas",
  name:"CARLAS Phantom Lemon Yellow",
  type:"color",
  article:"CLS-TPU5302N",
  color:"Phantom Lemon Yellow",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6266-3334-4633-b831-303865656233/3eb993bbe6793c78fe3e7658b7edd1da.webp",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-pink-to-purple",
  collection:"carlas",
  name:"CARLAS Pink To Purple",
  type:"color",
  article:"CLS-TPU1320",
  color:"Pink To Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6331-3564-4232-a366-666331363738/92963b10c4edd3848bb8a48326c48f32.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Хамелеон."
},
{
  id:"carlas-rainbow-emerald-tiffany",
  collection:"carlas",
  name:"CARLAS Rainbow Emerald Tiffany",
  type:"color",
  article:"CLS-TPU2605G",
  color:"Rainbow Emerald Tiffany",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3039-3931-4230-b031-633732663766/f00fed0b65face89e1b3c27b716cd855.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-rainbow-splendid-grey",
  collection:"carlas",
  name:"CARLAS Rainbow Splendid Grey",
  type:"color",
  article:"CLS-TPU2607G",
  color:"Rainbow Splendid Grey",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6539-3932-4161-a162-353639333862/4c93f369e7d1f4b508628d15e08c91b3.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-rainbow-emerald-pink",
  collection:"carlas",
  name:"CARLAS Rainbow Emerald Pink",
  type:"color",
  article:"CLS-TPU2613",
  color:"Rainbow Emerald Pink",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3235-3864-4933-a636-623736356439/663fa1ac5b6ff7d1a7fd23e7a03a73a2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-rainbow-emerald-green",
  collection:"carlas",
  name:"CARLAS Rainbow Emerald Green",
  type:"color",
  article:"CLS-TPU5304H",
  color:"Rainbow Emerald Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3234-3964-4539-a435-643935383566/726009ffca286ff4bffc17b4c56f1dd0.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-fantacy-colorful-silver",
  collection:"carlas",
  name:"CARLAS Fantasy Colorful Silver",
  type:"color",
  article:"CLS-TPU6508",
  color:"Fantasy Colorful Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3066-3135-4466-b037-633238383330/44619ced840465182f2e423055cf29ef.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Rainbow."
},
{
  id:"carlas-phantom-shiny-silver",
  collection:"carlas",
  name:"CARLAS 3D Phantom Shiny Silver",
  type:"color",
  article:"CLS-TPU0608",
  color:"3D Phantom Shiny Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3564-3263-4836-a463-633135316138/0ec4316f0e653cb1a1d46edefe9a5337.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-liquid-gold",
  collection:"carlas",
  name:"CARLAS Phantom Liquid Gold",
  type:"color",
  article:"CLS-TPUGB03",
  color:"Phantom Liquid Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6235-3435-4632-b666-323261316630/3f5f1dd8d73bae29fd151bc8995e582d.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-liquid-blue",
  collection:"carlas",
  name:"CARLAS Phantom Liquid Blue",
  type:"color",
  article:"CLS-TPUGB05",
  color:"Phantom Liquid Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6333-3832-4435-b062-353633656638/1dc530046507986c341809b229789d67.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-liquid-purple",
  collection:"carlas",
  name:"CARLAS Phantom Liquid Purple",
  type:"color",
  article:"CLS-TPUGB20",
  color:"Phantom Liquid Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6666-3830-4838-a566-613339343861/7728fbe3fce92a92a20a4cc74ca37def.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-liquid-brown",
  collection:"carlas",
  name:"CARLAS Phantom Liquid Brown",
  type:"color",
  article:"CLS-TPUGB25",
  color:"Phantom Liquid Brown",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6335-3539-4635-b739-646334396461/4f2b0e6ffef38ba18871da51990e099c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-white-to-blue",
  collection:"carlas",
  name:"CARLAS Diamond White To Blue",
  type:"color",
  article:"CLS-TPU5605",
  color:"Diamond White To Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3762-3737-4832-b261-353637353337/TPU_Diamond_White_to.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-king-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond King Sparkle",
  type:"color",
  article:"CLS-TPU8803",
  color:"Diamond King Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3438-6336-4737-b263-343064656536/38d1528a83a8cbf7972f840adb976bbc.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-emerald-green-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Emerald Green Sparkle",
  type:"color",
  article:"CLS-TPU8804",
  color:"Diamond Emerald Green Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6566-3263-4939-b636-656461346138/88034dcd34e6e084c2e513c25db6ae08.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-green-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Green Sparkle",
  type:"color",
  article:"CLS-TPU8804Q",
  color:"Diamond Green Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3032-3064-4865-b763-626363643964/7e45a8bbf53f34f81ab0f63fb345861a.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-blue-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Blue Sparkle",
  type:"color",
  article:"CLS-TPU8805Q",
  color:"Diamond Blue Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3639-3937-4132-a263-373066363531/b023873140c6d529bcfaef25e3ac6b06.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-silver-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Silver Sparkle",
  type:"color",
  article:"CLS-TPU8809",
  color:"Diamond Silver Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6365-6337-4961-a566-396365656539/1c79b9fa4e9fbb512111e01f1da8c425.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-black-charm-red-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Black Charm Red Sparkle",
  type:"color",
  article:"CLS-TPU8801Q",
  color:"Diamond Black Charm Red Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3637-3738-4933-b831-306331303762/aea7ec0ba7a37d350848e9c70d4c4bd1.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-gold-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Gold Sparkle",
  type:"color",
  article:"CLS-TPU8231",
  color:"Diamond Gold Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3637-3930-4232-b562-373335393930/1ffdd21c4b19cd4368372ec745d94ae7.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-diamond-pearl-blue-and-purple",
  collection:"carlas",
  name:"CARLAS Diamond Peal Blue And Purple",
  type:"color",
  article:"CLS-TPU8605L",
  color:"Diamond Peal Blue And Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6536-3839-4330-a463-663463373531/439095629a29bbc79b2715026390c0f3.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-brillian-greenstone-hyacint",
  collection:"carlas",
  name:"CARLAS Brillian Greenstone Hyacinth",
  type:"color",
  article:"CLS-TPU8804",
  color:"Brillian Greenstone Hyacinth",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6663-6334-4734-b564-656136616137/728fdf65b89e35bd17d7596805195e54.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-brillian-bluestone-muave",
  collection:"carlas",
  name:"CARLAS ",
  type:"color",
  article:"CLS-TPU8805",
  color:"Brillian Bluestone Mauve",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6238-3735-4531-b863-323931303735/962c1e8860c2a1f1aeb3a51feb9e9074.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-phantom-gold-green",
  collection:"carlas",
  name:"CARLAS 3D Phantom Gold-Green",
  type:"color",
  article:"CLS-TPU8904H",
  color:"3D Phantom Gold-Green",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3036-3261-4832-a537-363139353638/0cdbe9f445d479fdd9368e8ca5e1e3e0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-shiny-silver",
  collection:"carlas",
  name:"CARLAS 3D Phantom Shiny Silver",
  type:"color",
  article:"CLS-TPU8908",
  color:"3D Phantom Shiny Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3737-3536-4235-a664-396338353732/eddbabd7c9af327dacf67d238eec12e1.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-green-blue-purple",
  collection:"carlas",
  name:"CARLAS 3D Phantom Green Blue Purple",
  type:"color",
  article:"CLS-TPU8920",
  color:"3D Phantom Green Blue Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3261-6361-4436-b361-343338356636/78b16ceab0a824fa37cf929069b56ae9.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-jasper-enchanting-blue",
  collection:"carlas",
  name:"CARLAS 3D Phantom Jasper Enchanting Blue",
  type:"color",
  article:"CLS-TPU0405",
  color:"3D Phantom Jasper Enchanting Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3264-3239-4931-b163-393566303061/e3aa8a81d1f3b6a0456c84be8161ea21.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-phantom-jasper-enchanting-purple",
  collection:"carlas",
  name:"CARLAS 3D Phantom Jasper Enchanting Purple",
  type:"color",
  article:"CLS-TPU0420B",
  color:"3D Phantom Jasper Enchanting Purple",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3039-6261-4536-a138-333564646661/f4da86fdb13a894841c60c4dbcb601ed.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Phantom."
},
{
  id:"carlas-diamond-red-sparkle",
  collection:"carlas",
  name:"CARLAS Diamond Red Sparkle",
  type:"color",
  article:"CLS-TPU8801",
  color:"Diamond Red Sparkle",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6634-3134-4637-b430-386436346261/b4e75ece905cdc4a944278d388114d19.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Diamond."
},
{
  id:"carlas-matte-liquid-metal-ruby-red",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Ruby Red",
  type:"color",
  article:"CLS-TPUM7101B",
  color:"Matte Liquid Metal Ruby Red",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3437-3939-4830-b766-646661306432/6960a55264268b2498567dbfd13915e5.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-matte-liquid-metal-gem-gold",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Gem Gold",
  type:"color",
  article:"CLS-TPUM7103B",
  color:"Matte Liquid Metal Gem Gold",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6366-6131-4262-a162-666665323536/891316c549fcb336b44d6d7c8c554d99.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-matte-liquid-metal-saphire-blue",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Sapphire Blue",
  type:"color",
  article:"CLS-TPUM7105B",
  color:"Matte Liquid Metal Sapphire Blue",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6565-6165-4136-b930-623563303461/f48af5c5bb35da3b92b7febc3370be12.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-matte-liquid-metal-bright-silver",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Bright Silver",
  type:"color",
  article:"CLS-TPUM7108L",
  color:"Matte Liquid Metal Bright Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6637-6531-4636-b664-316333356233/e013c0458ef8b05ee1956c838fd6c158.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-matte-liquid-metal-moonlight-silver",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Moonlight Silver",
  type:"color",
  article:"CLS-TPUM7108Y",
  color:"Matte Liquid Metal Moonlight Silver",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6130-6563-4363-a231-303937636162/b7fac4fd33bc764c63b65acdf7b089e2.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-magenta",
  collection:"carlas",
  name:"CARLAS Liquid Metal Magenta",
  type:"color",
  article:"CLS-TPU7101Y",
  color:"Liquid Metal Magenta",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6162-3030-4163-b737-353231633130/fb96e1180a320dad7a5fc2926a588982.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-leaden-gray",
  collection:"carlas",
  name:"CARLAS Liquid Leaden Gray",
  type:"color",
  article:"CLS-TPU7107Q",
  color:"Liquid Leaden Gray",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3737-3834-4533-b366-613430656438/790775b7bceac79a729a751c16fa5671.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-iron-oxide-black",
  collection:"carlas",
  name:"CARLAS Liquid Iron Oxide Black",
  type:"color",
  article:"CLS-TPU7106W",
  color:"Liquid Iron Oxide Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3635-3834-4139-b466-386539303839/TPU_Liquid_Oxide_Bla.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-saphire-blue",
  collection:"carlas",
  name:"CARLAS Liquid Metal Sapphire Blue",
  type:"color",
  article:"CLS-TPU7105B",
  color:"Liquid Metal Sapphire Blue",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3962-6561-4539-b536-633137663131/fa9766b19aa69df400efe318db0e0518.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-ruby-orange",
  collection:"carlas",
  name:"CARLAS Liquid metal Ruby Orange",
  type:"color",
  article:"CLS-TPU7112B",
  color:"Liquid metal Ruby Orange",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6563-3131-4338-a433-363139646461/78175b58001235c5b17ec21a3feb3903.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-ruby-red",
  collection:"carlas",
  name:"CARLAS Liquid Metal Ruby Red",
  type:"color",
  article:"CLS-TPU7101B",
  color:"Liquid Metal Ruby Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3862-3436-4138-a436-336230323937/34ed65299f2a4c22df67693fc4f31373.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-gem-gold",
  collection:"carlas",
  name:"CARLAS Liquid Metal Gem Gold",
  type:"color",
  article:"CLS-TPU7103B",
  color:"Liquid Metal Gem Gold",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3434-3136-4965-a461-373565313631/f73afdfc5ddccbe2743d20270f264826.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-bright-silver",
  collection:"carlas",
  name:"CARLAS Liquid Metal Bright Silver",
  type:"color",
  article:"CLS-TPU7108L",
  color:"Liquid Metal Bright Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3036-6130-4339-a639-353466663539/dc94997f7eb4fabdd2b3b545adb077ad.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянец поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-silver",
  collection:"carlas",
  name:"CARLAS Liquid Metal Silver",
  type:"color",
  article:"CLS-TPU7107F",
  color:"Liquid Metal Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3837-6439-4036-b039-366632653231/2970408511d891b901be98c5aa02b4ce.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянец поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-aluminium-mercury",
  collection:"carlas",
  name:"CARLAS Liquid Metal Aluminum Mercury",
  type:"color",
  article:"CLS-TPU7107L",
  color:"Liquid Metal Aluminum Mercury",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3534-3531-4363-b734-333438323264/dadcd87450a03761b580ef098592714c.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянец поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-antique-bronze",
  collection:"carlas",
  name:"CARLAS Liquid Metal Antique Bronze",
  type:"color",
  article:"CLS-TPU7125",
  color:"Liquid Metal Antique Bronze",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3534-3865-4865-b835-343764613765/67589d9b39cb7af3989c0755ae6e84a8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянец поверхность. Liquid Metal."
},
{
  id:"carlas-liquid-metal-cherry-red",
  collection:"carlas",
  name:"CARLAS Liquid Metal Cherry Red",
  type:"color",
  article:"CLS-TPU7101T",
  color:"Liquid Metal Cherry Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6238-3734-4464-b538-373666303762/0e70a1f092b829bed80e9f3a03a57c21.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянец поверхность. Liquid Metal."
},
{
  id:"carlas-matte-liquid-metal-saphire-orange",
  collection:"carlas",
  name:"CARLAS Matte Liquid Metal Sapphire Orange",
  type:"color",
  article:"CLS-TPUM7112B",
  color:"Matte Liquid Metal Sapphire Orange",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3865-6337-4537-b761-623730383265/eba72aa8240210b036bfe423a0b16ba8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Liquid Metal."
},
{
  id:"carlas-5d-carbon-fiber-light-black",
  collection:"carlas",
  name:"CARLAS 5D Carbon Fiber Light Black",
  type:"color",
  article:"CLS-TPUTC06L",
  color:"5D Carbon Fiber Light Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3432-6665-4366-b237-636431376162/TPU_5D_Black_Carbon_.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-5d-light-clear-carbon-fiber",
  collection:"carlas",
  name:"CARLAS 5D Light Clear Carbon Fiber",
  type:"color",
  article:"CLS-TPU",
  color:"5D Light Clear Carbon Fiber",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/tild3635-6463-4236-b838-366135613234/TPU_5D_Clear_Carbon_.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-clear-auspicious-cloud",
  collection:"carlas",
  name:"CARLAS Clear Auspicious Cloud",
  type:"color",
  article:"CLS-TPUXY10",
  color:"Clear Auspicious Cloud",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3331-3863-4163-a330-386165303464/ff2454efe43e4d5082db75eb8ae2e176.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-blacstone-charcoal",
  collection:"carlas",
  name:"CARLAS Blackstone Charcoal",
  type:"color",
  article:"CLS-TPU7107",
  color:"Blackstone Charcoal",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3434-6565-4462-b635-306632613761/c79ee8b5e1d485d7ad55b711b4714b19.jpg",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-clear-camouflage-black",
  collection:"carlas",
  name:"CARLAS Clear Camouflage Black",
  type:"color",
  article:"CLS-TPUCF10",
  color:"Clear Camouflage Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6539-3764-4531-a235-376336383663/7b4eb940b30259ebcf916059f30b5cc1.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-camouflage-black",
  collection:"carlas",
  name:"CARLAS Camouflage Black",
  type:"color",
  article:"CLS-TPUCF06",
  color:"Camouflage Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3133-6237-4564-a561-323134363835/bf484376998e220f8aeda1aa1c72b061.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-carbon-fiber-frost-red",
  collection:"carlas",
  name:"CARLAS Carbon Fiber Frost Red",
  type:"color",
  article:"CLS-TPUTC01B",
  color:"Carbon Fiber Frost Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3238-6438-4330-a432-646563323261/498e9abc4d565471e95a20ba37612995.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-clear-forged-carbon",
  collection:"carlas",
  name:"CARLAS Clear Forged Carbon",
  type:"color",
  article:"CLS-TPUXK10D",
  color:"Clear Forged Carbon",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3533-3335-4539-b431-313437393464/dc1d3d730c7810eb4742e22fe5208954.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-clear-forged-carbon",
  collection:"carlas",
  name:"CARLAS Clear Forged Carbon",
  type:"color",
  article:"CLS-TPUXK10D",
  color:"Clear Forged Carbon",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3533-3335-4539-b431-313437393464/dc1d3d730c7810eb4742e22fe5208954.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-matte-5d-carbon-fiber-black",
  collection:"carlas",
  name:"CARLAS Matte 5D Carbon Fiber Black",
  type:"color",
  article:"CLS-TPUMTC06",
  color:"Matte 5D Carbon Fiber Black",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6466-6265-4139-a534-623333333761/06d45d6a4cafa2c1ffd88e3f68dd55cb.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Карбон."
},
{
  id:"carlas-matte-forged-carbon-black",
  collection:"carlas",
  name:"CARLAS Matte Forged Carbon Black",
  type:"color",
  article:"CLS-TPUMXK06D",
  color:"Matte Forged Carbon Black",
  finish:"Мат",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3431-6432-4262-b634-356236666139/9674c7a99d9b3cd3338f4439a41db072.png",
  description:"Цветная полиуретановая плёнка CARLAS. Матовая поверхность. Карбон."
},
{
  id:"carlas-straw-carbon-red",
  collection:"carlas",
  name:"CARLAS Straw Carbon Red",
  type:"color",
  article:"CLS-TPUTC01",
  color:"Straw Carbon Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3439-6530-4534-a466-636437636164/a7103da565f76b1c582b31a002b82a1e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber",
  type:"color",
  article:"CLS-TPUTC03",
  color:"Metallic Carbon Fiber",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3636-6332-4562-b336-623763363961/cf8c7bf628f3a55fee1b1ce12f241c5e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-5d-carbon-fiber-light-grey",
  collection:"carlas",
  name:"CARLAS 5D Carbon Fiber Light Grey",
  type:"color",
  article:"CLS-TPUTC03L",
  color:"5D Carbon Fiber Light Grey",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6561-3839-4531-a137-653833353439/cb32c6a4f865d5fca61bc498cf29e6c0.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-carbon-fiber-frost-silver",
  collection:"carlas",
  name:"CARLAS Carbon Fiber Frost Silver",
  type:"color",
  article:"CLS-TPUTC08B",
  color:"Carbon Fiber Frost Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6536-6261-4431-a236-346531653635/9b840e6c76d10f367c853b8ef4a5df7b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-5d-clear-carbon-fiber",
  collection:"carlas",
  name:"CARLAS 5D Clear Carbon Fiber",
  type:"color",
  article:"CLS-TPUTC10",
  color:"5D Clear Carbon Fiber",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3066-3462-4834-b133-333030656532/a5c33be2a694568c6ba2de070745b700.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-forged-carbon-red",
  collection:"carlas",
  name:"CARLAS Forged Carbon Red",
  type:"color",
  article:"CLS-TPUXK01D",
  color:"Forged Carbon Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6166-6131-4330-b739-356566333964/d9e1884128a66c84da89000336417037.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-forged-carbon-black",
  collection:"carlas",
  name:"CARLAS Forged Carbon Black",
  type:"color",
  article:"CLS-TPUXK06D",
  color:"Forged Carbon Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3735-3737-4366-a336-323232643961/876766477655895c610c360ebf8ae5d6.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-5d-carbon-fiber",
  collection:"carlas",
  name:"CARLAS 5D Carbon Fiber",
  type:"color",
  article:"N-TC06",
  color:"5D Carbon Fiber",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3061-3031-4365-a132-393137343738/9f08be3c07ec4dc8c431051ca70b99d8.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-5d-carbon-fiber-black-rough-pattern",
  collection:"carlas",
  name:"CARLAS 5D Carbon Fiber Black Rough Pattern",
  type:"color",
  article:"CLS-TPUTC06C",
  color:"5D Carbon Fiber Black Rough Pattern",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3330-3432-4536-b066-656535303761/e3fbb594eee0517a1df345de14f82d86.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-straw-carbon-silver",
  collection:"carlas",
  name:"CARLAS Straw Carbon Silver",
  type:"color",
  article:"CLS-TPUTC08",
  color:"Straw Carbon Silver",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6664-6139-4864-b263-613031373738/be77f9052a6e6957ff11a4b70896562b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber-ruby-red",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber Ruby Red",
  type:"color",
  article:"CLS-TPUTX01B",
  color:"Metallic Carbon Fiber Ruby Red",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6132-3631-4466-b939-393366306330/369895cc28f3253f6a49aa8576fd3ce5.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber-blue-purple",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber Blue-Purple-Red",
  type:"color",
  article:"CLS-TPUTX05",
  color:"Metallic Carbon Fiber Blue-Purple-Red",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3964-3833-4436-a134-313034376561/b139962d9d1ff9b4a697d810e3c9e22e.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber-green-blue-purple",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber Green-Blue-Purple",
  type:"color",
  article:"CLS-TPUTX04",
  color:"Metallic Carbon Fiber Green-Blue-Purple",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3935-3562-4337-a632-333232396463/cc5348aada2f1a676822591825f8048f.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber-serene-blue",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber Serene Blue",
  type:"color",
  article:"CLS-TPUTX05N",
  color:"Metallic Carbon Fiber Serene Blue",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6231-3034-4166-b237-646364316364/157dfbe1af51363cd29e09cfb09da946.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-metallic-carbon-fiber-holographic-black",
  collection:"carlas",
  name:"CARLAS Metallic Carbon Fiber Holographic Black",
  type:"color",
  article:"CLS-TPUTX06D",
  color:"Metallic Carbon Fiber Holographic Black",
  finish:"Металлик",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3039-3966-4334-b037-383538373839/7f5ac95d9c816b78566d75f75041f4ae.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Карбон."
},
{
  id:"carlas-auspicious-cloud-red",
  collection:"carlas",
  name:"CARLAS Auspicious Cloud Red",
  type:"color",
  article:"CLS-TPUXY01",
  color:"Auspicious Cloud Red",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3733-3538-4530-a630-636133303531/cab2134035a254b84182fd3de6bd0e7b.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-auspicious-clouds-black",
  collection:"carlas",
  name:"CARLAS Auspicious Clouds Black",
  type:"color",
  article:"CLS-TPUXY06",
  color:"Auspicious Clouds Black",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor3836-6531-4837-b530-613038333463/af951d85804262c8fe3268946f2ef488.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-barbarian-flower-stone",
  collection:"carlas",
  name:"CARLAS Barbarian Flower Stone",
  type:"color",
  article:"CLS-TPUAR07D",
  color:"Barbarian Flower Stone",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6665-6538-4365-a164-613333653866/e522299c4aa798bde7b2179f0023a703.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
{
  id:"carlas-cloud-peak-stone",
  collection:"carlas",
  name:"CARLAS Cloud Peak Stone",
  type:"color",
  article:"CLS-TPUAR09",
  color:"Cloud Peak Stone",
  finish:"Глянец",
  material:"TPU",
  image:"https://static.tildacdn.com/stor6632-3832-4361-a161-633361313137/b4db64aac129b9cf1c6333052ab0c472.png",
  description:"Цветная полиуретановая плёнка CARLAS. Глянцевая поверхность. Фактура."
},
// ------------------------------------------
// 2.2.5. NAR COLOR
// ------------------------------------------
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
  const productId = item.productId || item.id;
  const product = products.find(p => p.id === productId);

  if(!product) return "";

  const variant = item.variantIndex !== null &&
                  item.variantIndex !== undefined
    ? product.variants?.[item.variantIndex]
    : null;

  const article = variant?.article || product.article || "не указан";
  const format = variant?.label ? ` · Формат: ${variant.label}` : "";
  const price = variant?.price !== undefined
    ? ` · Цена: ${variant.price.toLocaleString("ru-RU")} ₽`
    : "";

  return `${product.name}${format} · Артикул: ${article}${price} · Количество: ${item.quantity}`;
}).filter(Boolean);

const total = cart.reduce((sum, item) => {
  const productId = item.productId || item.id;
  const product = products.find(p => p.id === productId);

  if (!product) return sum;

  const variant = item.variantIndex !== null &&
                  item.variantIndex !== undefined
    ? product.variants?.[item.variantIndex]
    : null;

  return sum + (variant?.price || 0) * item.quantity;
}, 0);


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
    activeLine="all",
    activeOversallLine="all",
    favorites=new Set(),
    favoritesOnly=false;

let spectrollFilters = {
  type: "all",
  material: "all",
  finish: "all",
  color: "all",
  width: "all",
  vlt: "all"
};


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

  if(p.type !== "color" && p.collection !== "oversall") return "";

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
function renderSpectrollFilters(){
  const panel = document.querySelector("#spectrollFilterPanel");

  if(!panel) return;

  panel.innerHTML = `
    <div class="filter-row">
      <select data-spectroll-filter="type">
        <option value="all">Все типы плёнки</option>
        <option value="body">Кузовная PPF</option>
        <option value="optics">Для оптики</option>
        <option value="tint">Тонировочная</option>
        <option value="windshield">Для лобового стекла</option>
      </select>

      <select data-spectroll-filter="material">
        <option value="all">Все материалы</option>
        <option value="polyurethane">Полиуретан</option>
        <option value="tph">TPH</option>
        <option value="vinyl">Винил</option>
      </select>

      <select data-spectroll-filter="finish">
        <option value="all">Любая поверхность</option>
        <option value="gloss">Глянец</option>
        <option value="matte">Мат</option>
        <option value="satin">Сатин</option>
      </select>

      <select data-spectroll-filter="color">
        <option value="all">Все цвета</option>
        <option value="transparent">Прозрачный</option>
        <option value="black">Чёрный</option>
        <option value="gray">Серый</option>
        <option value="gold">Золотой</option>
        <option value="silver">Серебряный</option>
      </select>

      <select data-spectroll-filter="width">
        <option value="all">Любая ширина</option>
        <option value="0.3">0,3 м</option>
        <option value="0.6">0,6 м</option>
        <option value="1.22">1,22 м</option>
        <option value="1.52">1,52 м</option>
        <option value="1.8">1,8 м</option>
      </select>

      <select data-spectroll-filter="vlt">
        <option value="all">Любая светопропускаемость</option>
        <option value="5">5%</option>
        <option value="15">15%</option>
        <option value="20">20%</option>
        <option value="35">35%</option>
        <option value="50">50%</option>
      </select>
    </div>
  `;

  panel.querySelectorAll("[data-spectroll-filter]").forEach(select=>{
    select.value = spectrollFilters[select.dataset.spectrollFilter];

    select.addEventListener("change",()=>{
      spectrollFilters[select.dataset.spectrollFilter] = select.value;
      renderProducts();
    });
  });
}
function syncCollectionFilters(){
  const isSpectroll = selectedCollection === "spectroll";
  const isCarlas = selectedCollection === "carlas";
  const isOversall = selectedCollection === "oversall";

  const showColor =
    selectedCollection === "all" ||
    isCarlas ||
    selectedCollection === "nar-color" ||
    isOversall;

  const standardFilters = document.querySelector(
    ".products-section > .filter-row"
  );

  const colorFilters = document.querySelector(
    ".color-filter-section"
  );

  const lineFilters = document.querySelector(
    "#lineFilterSection"
  );
  const oversallLineFilters = document.querySelector(
  "#oversallLineFilterSection"
);

  const spectrollSection = document.querySelector(
    "#spectrollFilterSection"
  );

  // Фильтр поверхности
  if(standardFilters){
    standardFilters.hidden = isSpectroll;
  }

  // Фильтр цвета
  if(colorFilters){
    colorFilters.hidden = isSpectroll || !showColor;
  }

  // Фильтр линеек пока оставляем CARLAS
  if(lineFilters){
    lineFilters.hidden = !isCarlas;
  }
  if(oversallLineFilters){
  oversallLineFilters.hidden = !isOversall;
}

  // Специальные фильтры Spectroll
  if(spectrollSection){
    spectrollSection.hidden = !isSpectroll;
  }

  // Сбрасываем цвет, если в коллекции он не используется
  if(!showColor || isSpectroll){
    activeColor = "all";

    const colorFilterRow = document.querySelector("#colorFilterRow");

    if(colorFilterRow){
      colorFilterRow.querySelectorAll(".color-filter").forEach(btn=>{
        btn.classList.toggle(
          "active",
          btn.dataset.color === "all"
        );
      });
    }
  }

  // Сбрасываем линейки вне CARLAS
  if(!isCarlas && !isOversall){
    activeLine = "all";

    const lineFilterRow = document.querySelector("#lineFilterRow");

    if(lineFilterRow){
      lineFilterRow.querySelectorAll(".line-filter").forEach(btn=>{
        btn.classList.toggle(
          "active",
          btn.dataset.line === "all"
        );
      });
    }
  }

  if(!isOversall){
  activeOversallLine = "all";

  const oversallRow = document.querySelector("#oversallLineFilterRow");

  if(oversallRow){
    oversallRow.querySelectorAll(".oversall-line-filter").forEach(btn=>{
      btn.classList.toggle(
        "active",
        btn.dataset.line === "all"
      );
    });
  }
}

if(isSpectroll){
  renderSpectrollFilters();
}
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
  selectedCollection = btn.dataset.id;
  favoritesOnly = false;

  productsTitle.textContent =
    collections.find(c=>c.id===selectedCollection).name;

  renderCategories(searchInput.value);
  syncCollectionFilters();
  renderProducts();

const productsSection = document.querySelector("#productsSection");

if(productsSection){
  productsSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
}));

}




function productCard(p){
  const c = collections.find(x => x.id === p.collection);

  const finishNames = {
    gloss: "ГЛЯНЕЦ",
    matte: "МАТ",
    satin: "САТИН",
    metallic: "МЕТАЛЛИК",
    chrome: "ХРОМ"
  };

  const finishGroup = getProductFinishGroup(p);
  const finishName = finishNames[finishGroup] || "ЗАЩИТНАЯ";
  const productLines = p.collection === "carlas"
  ? getProductLines(p)
  : p.collection === "oversall" && p.line
    ? [{
        id: p.line,
        name: {
          "liquid-metallic": "Liquid Metallic",
          "diamond": "Diamond",
          "chameleon": "Хамелеон",
          "carbon": "Карбон"
        }[p.line] || p.line
      }]
    : [];

const lineBadges = productLines.map(line =>
  `<span class="line-badge line-${line.id}">${line.name}</span>`
).join("");

  const finishBadge = finishGroup
    ? `<span class="finish-label">${finishName}</span>`
    : "";
  if (p.variants?.length) {
    const firstVariant = p.variants[0];

    return `<article class="product-card" data-id="${p.id}">
      <div class="product-visual finish-${p.type}">
        ${p.image
          ? `<img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">`
          : `<span class="visual-code">${c?.number || "00"} / SPECTROLL</span>
             <span class="visual-wordmark">JV</span>
             <span class="visual-corner">MATERIAL
PREVIEW</span>`
        }
      </div>

      <div class="product-info">
        <small>${c?.name || "COLLECTION"}</small>
        <h3>${p.name}</h3>
        <span class="finish-label">${finishName}</span>

        <div class="spectroll-variant-selector">
          ${p.variants.map((v, i) => `
            <button
              type="button"
              class="spectroll-variant-button ${i === 0 ? "active" : ""}"
              data-variant-index="${i}"
              data-product-id="${p.id}">
              ${v.label}
            </button>
          `).join("")}
        </div>

        <div class="spectroll-variant-info">
          <span class="spectroll-article">
            Артикул: ${firstVariant.article}
          </span>
          <strong class="spectroll-price">
            ${firstVariant.price.toLocaleString("ru-RU")} ₽
          </strong>
        </div>

        <p>${p.finish || "Защитная поверхность"} · Подробнее ↗</p>

        <button
          class="add-to-cart-button"
          data-cart-id="${p.id}"
          data-variant-index="0"
          type="button">
          В КОРЗИНУ <span>+</span>
        </button>
      </div>
    </article>`;
  }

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
    <div class="product-badges">
 ${lineBadges}
  ${finishBadge}
</div>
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

  productGrid.querySelectorAll(".spectroll-variant-button").forEach(button=>{
    button.addEventListener("click",event=>{
      event.stopPropagation();

      const productId = button.dataset.productId;
      const variantIndex = Number(button.dataset.variantIndex);
      const product = products.find(p=>p.id===productId);
      const variant = product?.variants?.[variantIndex];

      if(!variant) return;

      const card = button.closest(".product-card");

      card.querySelectorAll(".spectroll-variant-button").forEach(item=>{
        item.classList.toggle("active", item === button);
      });

      card.querySelector(".spectroll-article").textContent =
        "Артикул: " + variant.article;

      card.querySelector(".spectroll-price").textContent =
        variant.price.toLocaleString("ru-RU") + " ₽";

      card.querySelector(".add-to-cart-button").dataset.variantIndex =
        variantIndex;
    });
  });

  productGrid.querySelectorAll(".add-to-cart-button").forEach(button=>{
    button.addEventListener("click",event=>{
      event.stopPropagation();

      const productId = button.dataset.cartId;
      const product = products.find(p=>p.id===productId);

      const variantIndex = Number(button.dataset.variantIndex || 0);
      const variant = product?.variants?.[variantIndex] || null;

      const cartId = variant
        ? productId + "-" + variant.format
        : productId;

      const existing = cart.find(item=>item.id===cartId);

      if(existing){
        existing.quantity += 1;
      }else{
        cart.push({
          id:cartId,
          productId:productId,
          variantIndex:variant ? variantIndex : null,
          quantity:1
        });
      }

      saveCart();
      updateCartCount();

      const item = cart.find(item=>item.id===cartId);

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
    metallic: ["металлик"]
  };

  const words = finishGroups[filter] || [];

  return words.some(word => finish.includes(word));
}
function getProductLines(p) {
  const description = (p.description || "").toLowerCase();

  const lines = [
    { id: "diamond", name: "Diamond", words: ["diamond"] },
    { id: "chameleon", name: "Хамелеон", words: ["хамелеон", "chameleon"] },
    { id: "phantom", name: "Phantom", words: ["phantom"] },
    { id: "flash", name: "Flash", words: ["flash"] },
    { id: "chrome", name: "Хром", words: ["хром", "chrome"] },
    { id: "texture", name: "Фактура", words: ["фактура", "texture"] },
    { id: "carbon", name: "Карбон", words: ["карбон", "carbon"] }
  ];

  return lines.filter(line =>
    line.words.some(word => description.includes(word))
  );
}
function matchesSpectrollFilters(p){
  if(p.collection !== "spectroll") return true;

  const checks = {
    type: p.spectrollType,
    material: p.materialGroup,
    finish: p.finishGroup,
    color: p.colorGroup,
    width: String(p.width || ""),
    vlt: String(p.vlt || "")
  };

  return Object.entries(spectrollFilters).every(([key,value])=>{
    return value === "all" || checks[key] === value;
  });
}
function renderProducts(){
  let list = products.filter(p =>
    (selectedCollection === "all" ||
      p.collection === selectedCollection) &&

    (
      p.collection === "spectroll"
        ? matchesSpectrollFilters(p)
        : (
            matchesProductFinish(p, activeFilter) &&
            (activeColor === "all" ||
              getProductColorGroup(p) === activeColor) &&
           (
  (p.collection !== "carlas" ||
    activeLine === "all" ||
    getProductLines(p).some(line => line.id === activeLine))
  &&
  (p.collection !== "oversall" ||
    activeOversallLine === "all" ||
    p.line === activeOversallLine)
)
    )) &&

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
  selectedCollection = "all";
  activeFilter = "all";
  activeColor = "all";
  favoritesOnly = false;

  document.querySelectorAll(".filter-chip").forEach(b=>{
    b.classList.toggle("active", b.dataset.filter === "all");
  });

  const colorFilterRow = document.querySelector("#colorFilterRow");

  if(colorFilterRow){
    colorFilterRow.querySelectorAll(".color-filter").forEach(b=>{
      b.classList.toggle("active", b.dataset.color === "all");
    });
  }

  renderCategories(searchInput.value);
syncCollectionFilters();
renderProducts();
updateFavorites();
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
const lineFilterRow = document.querySelector("#lineFilterRow");

if(lineFilterRow){
  lineFilterRow.querySelectorAll(".line-filter").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeLine = btn.dataset.line;

      lineFilterRow.querySelectorAll(".line-filter").forEach(b=>{
        b.classList.toggle("active", b === btn);
      });

      renderProducts();
    });
  });
}

// Фильтры линеек OVERSALL
const oversallLineFilterRow = document.querySelector("#oversallLineFilterRow");

if(oversallLineFilterRow){
  oversallLineFilterRow.querySelectorAll(".oversall-line-filter").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeOversallLine = btn.dataset.line;

      oversallLineFilterRow.querySelectorAll(".oversall-line-filter").forEach(b=>{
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
renderCategories();
syncCollectionFilters();
renderProducts();
updateFavorites();
// JUST VINYL SPLASH SCREEN
window.addEventListener("load", () => {
  const splash = document.getElementById("splashScreen");

  if (splash) {
    setTimeout(() => {
      splash.remove();
    }, 3200);
  }
});
// Управление стрелками прокрутки фильтров
function setupFilterScroll(rowId, leftId, rightId) {
  const row = document.getElementById(rowId);
  const left = document.getElementById(leftId);
  const right = document.getElementById(rightId);

  if (!row || !left || !right) return;

  function updateArrows() {
    const maxScroll = row.scrollWidth - row.clientWidth;

    left.disabled = row.scrollLeft <= 2;
    right.disabled = row.scrollLeft >= maxScroll - 2;
  }

  left.addEventListener("click", () => {
    row.scrollBy({
      left: -Math.max(180, row.clientWidth * 0.7),
      behavior: "smooth"
    });
  });

  right.addEventListener("click", () => {
    row.scrollBy({
      left: Math.max(180, row.clientWidth * 0.7),
      behavior: "smooth"
    });
  });

  row.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);

  if ("ResizeObserver" in window) {
    new ResizeObserver(updateArrows).observe(row);
  }

  requestAnimationFrame(updateArrows);
}

function initFilterScroll() {
  setupFilterScroll("lineFilterRow", "lineScrollLeft", "lineScrollRight");
  setupFilterScroll("colorFilterRow", "colorScrollLeft", "colorScrollRight");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFilterScroll);
} else {
  initFilterScroll();
}
