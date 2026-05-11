# GREEN-API Test Task

Тестовое задание на должность DevOps-разработчика. HTML-страница, вызывающая методы [GREEN-API](https://green-api.com/):

- `getSettings`
- `getStateInstance`
- `sendMessage`
- `sendFileByUrl`

## Стек

Чистый HTML + CSS + JavaScript, без сборки и backend. Запросы к GREEN-API уходят напрямую из браузера.

## Запуск локально

Достаточно открыть `index.html` в любом современном браузере. Либо, чтобы избежать ограничений `file://`:

```bash
# Любой из вариантов:
npx serve .
python -m http.server 8000
```

Затем открыть `http://localhost:8000` (или порт, который выдаст `npx serve`).

## Как пользоваться

1. Создать инстанс на бесплатном тарифе в [личном кабинете GREEN-API](https://console.green-api.com/).
2. Подключить WhatsApp: отсканировать QR-код в личном кабинете.
3. Открыть страницу и ввести `idInstance` и `ApiTokenInstance` из личного кабинета.
4. Нажимать кнопки методов:
   - `getSettings`, `getStateInstance` — без дополнительных параметров.
   - `sendMessage` — указать номер получателя в формате `77771234567` (без `+`) и текст сообщения.
   - `sendFileByUrl` — указать номер и публичный URL файла.
5. Ответ метода появится в правом поле в виде JSON.

## Деплой на GitHub Pages

1. Запушить репозиторий на GitHub.
2. В Settings репозитория → Pages → Source: `main` / `/ (root)` → Save.
3. Через ~1 минуту страница будет доступна по адресу `https://<username>.github.io/<repo>/`.

## Структура

```
.
├── index.html    # разметка
├── styles.css    # стили
├── app.js        # обработчики кнопок и вызовы GREEN-API
└── README.md
```
