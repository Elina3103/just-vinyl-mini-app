
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { name, phone, items, total } = req.body;

    if (!name || !phone || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        error: "Заполните все данные"
      });
    }

    const message =
  `НОВАЯ ЗАЯВКА JUST VINYL\n\n` +
  `Имя: ${name}\n` +
  `Телефон: ${phone}\n\n` +
  `ЗАКАЗ:\n${items.join("\n")}\n\n` +
  `Всего позиций: ${items.length}\n` +
  `ИТОГО К ОПЛАТЕ: ${Number(total || 0).toLocaleString("ru-RU")} ₽`;

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
const managerChatId = process.env.TELEGRAM_MANAGER_CHAT_ID?.trim();
const checkResponse = await fetch(
  `https://api.telegram.org/bot${token}/getMe`
);

const checkResult = await checkResponse.json();

console.log("BOT CHECK:", checkResult.ok
  ? { ok: true, username: checkResult.result.username }
  : {
      ok: false,
      error_code: checkResult.error_code,
      description: checkResult.description,
      tokenExists: Boolean(token),
      tokenLength: token?.length,
      tokenFormat: /^\d+:.+$/.test(token || ""),
      hasWhitespace: /\s/.test(token || "")
    }
);
const response = await fetch(
  `https://api.telegram.org/bot${token}/sendMessage`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  }
);

const result = await response.json();

console.log("Telegram response:", result);

if (!result.ok) {
  return res.status(500).json({
    error: result.description || "Telegram не принял заявку"
  });
}

// Отправляем копию заявки в группу менеджеров
if (managerChatId) {
  const managerResponse = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: managerChatId,
        text: `🛍 НОВАЯ ЗАЯВКА С САЙТА JUST VINYL\n\n${message}`
      })
    }
  );

  const managerResult = await managerResponse.json();

  console.log("Manager group response:", managerResult);

  if (!managerResult.ok) {
    console.error("Ошибка отправки в группу:", managerResult);
  }
}

    return res.status(200).json({
      success: true
    });

  } catch (error) {
    return res.status(500).json({
      error: "Ошибка отправки заявки"
    });
  }
}

