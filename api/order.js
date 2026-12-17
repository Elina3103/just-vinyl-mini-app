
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
      `Всего рулонов: ${total}`;

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
  return res.status(500).json({
    error: result.description || "Telegram не принял заявку"
  });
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

