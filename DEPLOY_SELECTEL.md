# Деплой EKSAAL NAIL в Selectel

Проект подготовлен для совместного размещения на существующем VDS. Контейнеры не
занимают публичные порты `80/443`: Web доступен локально на `127.0.0.1:8081`, API —
на `127.0.0.1:4001`. Публичные домены подключаются через уже установленный nginx.

## 1. Подготовка

```bash
git clone https://github.com/morf2/eksaal-nail-mini-app.git
cd eksaal-nail-mini-app
cp selectel.env.example .env.selectel
```

Заполните `.env.selectel` реальными значениями. Файл не коммитится.

Обязательные production-переменные:

- `DATABASE_URL` — PostgreSQL;
- `PUBLIC_API_URL` — публичный HTTPS URL API;
- `CORS_ORIGIN` — публичный HTTPS URL сайта/Mini App;
- `ADMIN_LOGIN`, `ADMIN_PASSWORD_HASH`;
- `TELEGRAM_BOT_TOKEN`, `MASTER_TELEGRAM_CHAT_ID`;
- `WEB_APP_URL` — тот же публичный URL сайта/Mini App.

Внутренний `API_BASE_URL=http://api:4000` менять не нужно.

## 2. Проверка и запуск

```bash
docker compose --env-file .env.selectel -f docker-compose.selectel.yml config
docker compose --env-file .env.selectel -f docker-compose.selectel.yml up -d --build
docker compose -f docker-compose.selectel.yml ps
docker compose -f docker-compose.selectel.yml logs -f api bot
```

## 3. Проверка

```bash
curl http://127.0.0.1:4001/health
curl http://127.0.0.1:4001/portfolio
```

После подключения доменов и HTTPS обновите `PUBLIC_API_URL`, `CORS_ORIGIN` и
`WEB_APP_URL`, затем пересоберите сервисы командой из шага 2.

Пример nginx для сайта:

```nginx
server {
  server_name eksaal.example.ru;
  location / {
    proxy_pass http://127.0.0.1:8081;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}

server {
  server_name api.eksaal.example.ru;
  client_max_body_size 20m;
  location / {
    proxy_pass http://127.0.0.1:4001;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

## 4. Telegram

После запуска отправьте боту `/start` из аккаунта мастера. Если его `chat_id`
совпадает с `MASTER_TELEGRAM_CHAT_ID`, бот зарегистрирует роль `MASTER` и новые
заявки начнут приходить с кнопками подтверждения и отмены.
