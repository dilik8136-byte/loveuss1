# I LOVE YOU Telegram Bot

Телеграм-бот с двумя кнопками Web App:

1. `❤️ Heart` — анимация светящегося сердца
2. `💌 Love You` — анимация сердца из текста `I love you`

## Как запустить

### 1. Создай бота в BotFather
- Display name: `I LOVE YOU`
- Username: любой свободный, например `i_love_you_heart_bot`
- Получи токен

### 2. Установи Node.js
Подойдет Node.js 18+

### 3. Установи зависимости
```bash
npm install
```

### 4. Создай `.env`
Скопируй `.env.example` в `.env` и вставь свои данные:
```env
BOT_TOKEN=твой_токен
BASE_URL=https://твой-домен.com
PORT=3000
```

## Локальный запуск
```bash
npm start
```

## Важно
Telegram Web App кнопки нормально открываются только если `BASE_URL` доступен по `https`.

## Что хостить
Можно залить на:
- Render
- Railway
- VPS
- Replit

## Структура
- `/heart/` — первая анимация
- `/love/` — вторая анимация
- `server.js` — бот + web server
