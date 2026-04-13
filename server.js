require('dotenv').config();
const express = require('express');
const { Telegraf, Markup } = require('telegraf');

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const BASE_URL = process.env.BASE_URL;

if (!BOT_TOKEN) {
  throw new Error('BOT_TOKEN is missing in .env');
}

if (!BASE_URL) {
  throw new Error('BASE_URL is missing in .env');
}

app.use(express.static('public'));

app.get('/health', (_, res) => {
  res.json({ ok: true, app: 'I LOVE YOU bot' });
});

const bot = new Telegraf(BOT_TOKEN);

function mainKeyboard() {
  return Markup.keyboard([
    [
      Markup.button.webApp('❤️ Heart', `${BASE_URL}/heart/`),
      Markup.button.webApp('💌 Love You', `${BASE_URL}/love/`)
    ]
  ]).resize();
}

bot.start(async (ctx) => {
  const firstName = ctx.from?.first_name || 'love';
  await ctx.reply(
    `Привет, ${firstName} ❤️\nВыбирай одну из двух анимаций ниже:`,
    mainKeyboard()
  );
});

bot.command('menu', async (ctx) => {
  await ctx.reply('Вот твои кнопки ❤️', mainKeyboard());
});

bot.command('help', async (ctx) => {
  await ctx.reply(
    'Команды:\n/start — открыть меню\n/menu — показать кнопки еще раз',
    mainKeyboard()
  );
});

bot.on('message', async (ctx) => {
  await ctx.reply('Жми на кнопку ниже ❤️', mainKeyboard());
});

(async () => {
  await bot.launch();
  console.log('Telegram bot started');
})();

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

app.listen(PORT, () => {
  console.log(`Web server running on port ${PORT}`);
});
