# План: исправить запуск `warehouses`

1. Добавить в `apps/warehouses/package.json` явные runtime-зависимости NestJS, `reflect-metadata` и `rxjs`, согласованные с `documents` и корневым проектом.
2. Обновить `pnpm-lock.yaml` через `pnpm install`.
3. Пересобрать образ `warehouses` без кэша и проверить запуск вместе с локальным Supabase и PostgreSQL через Docker Compose.
4. Проверить HTTP endpoint `/api` у обоих сервисов и отсутствие ошибки `UnknownDependenciesException` в логах.
5. Запустить форматирование, lint, typecheck, unit-тесты и build.
