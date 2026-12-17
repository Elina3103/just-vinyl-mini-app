
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const managerChatId = process.env.TELEGRAM_MANAGER_CHAT_ID?.trim();
  if (!token) {
    return res.status(500).json({
      error: "Bot token is missing"
    });
  }

  const api = `https://api.telegram.org/bot${token}`;

  async function sendMessage(chatId, text, keyboard) {
    return fetch(`${api}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        reply_markup: keyboard
      })
    });
  }

  const menu = {
    inline_keyboard: [
      [
        { text: "📂 Каталог плёнок", callback_data: "catalog" }
      ],
      [
        { text: "📦 Оформить заявку", callback_data: "order" }
      ],
      [
        { text: "🔎 Узнать наличие", callback_data: "stock" }
      ],
      [
        { text: "👤 Связаться с менеджером", callback_data: "manager" }
      ],
      [
        { text: "ℹ️ Помощь", callback_data: "help" }
      ]
    ]
  };

  try {
    const message = req.body?.message;
    const callback = req.body?.callback_query;

    if (callback) {
      const chatId = callback.message.chat.id;
      console.log("CHAT INFO:", JSON.stringify({
  id: message.chat.id,
  type: message.chat.type,
  title: message.chat.title
}));
      const data = callback.data;

      await fetch(`${api}/answerCallbackQuery`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          callback_query_id: callback.id
        })
      });

      const responses = {
        catalog:
          "📂 Каталог JUST VINYL\n\nВсе коллекции и продукцию смотрите на нашем сайте:\nhttps://just-vinyl-mini-app1-bay.vercel.app/",

        order:
          "📦 Чтобы оформить заявку:\n\n1. Откройте каталог на сайте.\n2. Добавьте нужные плёнки в корзину.\n3. Заполните форму заявки.\n\nМенеджер получит ваш заказ в Telegram.",

        stock:
  "🔎 Напишите название плёнки, наличие которой хотите узнать.\n\nЯ передам ваш запрос менеджеру JUST VINYL.",

        manager:
          "👤 Связаться с менеджером JUST VINYL:\nhttps://t.me/just_vinyl_Elina",

        help:
          "ℹ️ JUST VINYL — помощник по выбору защитных плёнок.\n\nВыберите нужный раздел в меню."
      };

      if (data === "stock") {
  await sendMessage(
    chatId,
    "🔎 Напишите название плёнки, наличие которой хотите узнать.\n\nОтветьте на это сообщение, указав название продукции.",
    {
      force_reply: true,
      selective: true
    }
  );

  return res.status(200).json({ ok: true });
}

if (data === "stock") {
  await sendMessage(
    chatId,
    "🔎 Напишите название плёнки, наличие которой хотите узнать.\n\nОтветьте на это сообщение, указав название продукции.",
    {
      force_reply: true,
      selective: true
    }
  );

  return res.status(200).json({ ok: true });
}

await sendMessage(
  chatId,
  responses[data] || "Выберите нужный раздел:",
  menu
);

      return res.status(200).json({ ok: true });
    }

    if (message) {
      const chatId = message.chat.id;
      const text = message.text || "";
      if (message.chat.type !== "private") {
  return res.status(200).json({ ok: true });
}
    if (text === "/chatid") {
      await sendMessage(
    chatId,
    `ID этого чата: ${chatId}`
  );

     return res.status(200).json({ ok: true });
}
if (
  message.reply_to_message?.text?.includes("Напишите название плёнки")
  && text.trim()
) {
  const customer = message.from.username
    ? `@${message.from.username}`
    : `${message.from.first_name || "Клиент"}`;

  await sendMessage(
    managerChatId,
    `🔎 НОВЫЙ ЗАПРОС О НАЛИЧИИ\n\nКлиент: ${customer}\nНазвание плёнки: ${text}\nID клиента: ${chatId}`
  );

  await sendMessage(
    chatId,
    "✅ Ваш запрос передан менеджерам JUST VINYL!\n\nМы уточним наличие и свяжемся с вами."
  );

  return res.status(200).json({ ok: true });
}
      if (text === "/start" || text === "/menu") {
        await sendMessage(
          chatId,
          "Добро пожаловать в JUST VINYL! 🚘\n\nПрофессиональные защитные плёнки для автомобилей.\n\nВыберите, чем мы можем помочь:",
          menu
        );
      } else {
        await sendMessage(
          chatId,
          "Я помогу вам с каталогом, заявками и наличием продукции.\n\nВыберите нужный раздел:",
          menu
        );
      }
    }

    return res.status(200).json({ ok: true });

  } catch (error) {
    console.error("BOT ERROR:", error);

    return res.status(500).json({
      error: "Bot error"
    });
  }
}
