# Инструкция для ИИ-агента: деплой сайта katazaec

## Что это
Статический сайт на GitHub Pages: https://katazaec.github.io/
Репозиторий: https://github.com/katazaec/katazaec.github.io (публичный, ветка `main`, Pages отдаёт корень ветки).

- `/index.html` — лендинг (в строке ~159 ссылка на игру с cache-bust `game/?v=...`).
- `/game/` — игра «Симулятор: Квасоля, Йосул, Катазаец, Нацуки»: `index.html` (~3.6 МБ, весь JS инлайн), `cloud-config.js` (Supabase URL + anon key), `social.js`, `chat-schema.sql`, `SUPABASE-SETUP.md`.
- `/music.js`, `/assets/` — плеер и картинки.

## Как получить доступ на пуш
Токен создаёт владелец аккаунта (агент не может его сгенерировать):

1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access: **Only select repositories** → `katazaec/katazaec.github.io`.
3. Permissions: **Contents: Read and write**; **Metadata: Read** (больше ничего не нужно).
4. Expiration: 7 дней (после деплоя отозвать).

Пуш по HTTPS с токеном (подставь токен в `TOKEN`):

```bash
git clone https://x-access-token:TOKEN@github.com/katazaec/katazaec.github.io.git
cd katazaec.github.io
# ...правки...
git add -A && git commit -m "сообщение" && git push origin main
```

Если клон уже есть: `git remote set-url origin https://x-access-token:TOKEN@github.com/katazaec/katazaec.github.io.git`.

Правила: токен не коммитить, не писать в файлы и не выводить в логи; после работы отозвать. Секретов в репозитории нет и быть не должно: Supabase anon key публичный по дизайну, Groq-ключ живёт только в БД Supabase.

## Обязательный порядок деплоя
1. Правки в `game/index.html` делай python-скриптом по якорям (файл 3.6 МБ, `sed`/`head` по диапазонам ломаются).
2. Проверь синтаксис инлайн-JS:
   ```bash
   python3 - <<'PY'
   import re
   s=open('game/index.html',encoding='utf-8').read()
   js=[m.group(1) for m in re.finditer(r'<script>(.*?)</script>',s,re.S)]
   open('/tmp/game_inline.js','w',encoding='utf-8').write('\n'.join(js))
   PY
   node --check /tmp/game_inline.js
   ```
3. Подними cache-bust версию (формат `YYYYMMDDx`, буква в конце):
   - `index.html`: ссылка `game/?v=YYYYMMDDx`
   - `game/index.html`: теги `music.js?v=...`, `cloud-config.js?v=...`, `social.js?v=...` — только если менял эти файлы.
4. Коммит и пуш в `main`.
5. Подожди 60–120 с (Pages собирает), проверь live:
   ```bash
   curl -s --http1.1 "https://katazaec.github.io/?cb=$RANDOM" | grep -o 'game/?v=2026[0-9a-z]*'
   curl -s --http1.1 "https://katazaec.github.io/game/?v=НОВАЯ_ВЕРСИЯ" -o /tmp/live.html -w "%{http_code} %{size_download}\n"
   grep -c 'уникальная_строка_из_правки' /tmp/live.html
   ```
   Ожидаемо: 200, размер ~3.64 МБ, маркер найден.

## Чат с ИИ-персонажами (не ломать)
- Клиент вызывает Supabase RPC `chat_start` / `chat_poll` (проект `ymonkybgynldjzrkojjz`), модель `qwen/qwen3.8-27b` (+ gpt-oss fallback).
- Характеры — объект `CHAT_PROMPTS` в `game/index.html`; истории — localStorage `kotoz_chat_v2`.
- Лимиты сервера: 30/мин, 400/час, до 20 сообщений, ≤8000 символов; `max_tokens` 220 (gpt-oss 320).
- DDL/ключи — через Management API Supabase (PAT владельца), не через anon key. Инструкция: `game/SUPABASE-SETUP.md`.
- Сбросить переписки у всех: поднять версию ключа `kotoz_chat_v2` → `v3`.

## Откат
```bash
git revert --no-edit HEAD && git push origin main
```
или `git reset --hard <хороший_коммит> && git push --force-with-lease origin main` (только по прямой просьбе владельца).
