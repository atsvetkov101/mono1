# План: описать локальный запуск через Supabase CLI

1. Инициализировать и добавить в репозиторий безопасную конфигурацию `supabase/config.toml` для локального Supabase CLI без секретов.
2. Настроить `documents` в `docker-compose.yml` на локальную базу Supabase CLI через `host.docker.internal:54322`; убрать обязательную зависимость compose от отсутствующего `apps/documents/.env`.
3. Обновить `apps/documents/.env.example` и `README.md`: описать установку/запуск Supabase CLI, порядок `supabase start` → `docker compose up --build`, адреса сервисов и остановку обоих окружений.
4. Проверить конфигурацию Supabase, запустить локальный Supabase и compose, проверить состояние контейнеров и HTTP-доступность сервисов.
5. Запустить стандартные проверки форматирования, lint, typecheck, unit-тесты и build; отдельно зафиксировать уже существующие runtime-проблемы, если они помешают запуску приложений.
