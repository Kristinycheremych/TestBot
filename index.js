// 1.  Подключаю библиотеку для работы с Telegram
const TelegramBot = require("node-telegram-bot-api");

// 2. Вставляю токен моего бота, который я получила от BotFather
const token = "8599838138:AAGLfFCu5Nte2uCt1Z4LnhzQHmnxCv-xz4U";

// 3. Создаю бота с включенным опросом, чтобы он мог получать сообщения
const bot = new TelegramBot(token, { polling: true });

// 4. Настраиваю обработку команды /start

bot.onText(/\/start/, (msg) => {
  // Отправляю приветственное сообщение, объясняю пользователю, что делать
  bot.sendMessage(
    msg.chat.id,
    "Привет! Пришли дату в формате ГГГГ-ММ-ДД, я скажу, сколько дней до неё или прошло."
  );
});

// 5. Обрабатываю все остальные сообщения (предполагаю, что это даты)
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Игнорирую команду /start, чтобы не обрабатывать её как дату
  if (text.startsWith("/start")) return;

  // Пробую создать объект даты из текста, который прислал пользователь
  const date = new Date(text);

  // Если дата некорректная, говорю об этом пользователю
  if (isNaN(date)) {
    bot.sendMessage(chatId, "Неправильный формат даты. Используй ГГГГ-ММ-ДД.");
    return;
  }

  // Обнуляю часы, минуты и секунды, чтобы считать только дни
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  // Считаю разницу в днях между присланной датой и сегодняшним днем
  const diffDays = Math.round((date - today) / (1000 * 60 * 60 * 24));

  // В зависимости от результата отправляю сообщение:
  if (diffDays > 0) {
    bot.sendMessage(chatId, `До ${text} осталось ${diffDays} дней.`);
  } else if (diffDays < 0) {
    bot.sendMessage(chatId, `${-diffDays} дней прошло с ${text}.`);
  } else {
    bot.sendMessage(chatId, "Сегодня именно эта дата!");
  }
});
