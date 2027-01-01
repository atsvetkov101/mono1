# Company services monorepo

Nx-монорепозиторий с двумя независимыми NestJS-бэкенд-сервисами:

- `documents` — документы сотрудников и подписи;
- `warehouses` — личные склады сотрудников.

Оба сервиса знают сотрудника только по `employeeId`. На начальном этапе сервисы не взаимодействуют друг с другом и не реализуют аутентификацию или авторизацию.

## Стек

- Node.js 24;
- pnpm;
- Nx;
- NestJS;
- TypeScript;
- Sequelize;
- Vitest;
- Docker;
- GitHub Actions.

## Базы данных

- `documents` использует Supabase PostgreSQL; локальный экземпляр запускается через Supabase CLI.
- `warehouses` использует PostgreSQL.

Для локального запуска без Docker скопируйте соответствующий `.env.example` в `.env`. Настоящие секреты не должны попадать в репозиторий.

## Запуск проверок

```bash
pnpm install
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Для запуска отдельного сервиса:

```bash
pnpm nx serve documents
pnpm nx serve warehouses
```

## Локальный запуск через Supabase CLI и Docker Compose

Требования: Docker Desktop, Node.js 24 и pnpm. Supabase CLI запускается через `pnpm dlx`, поэтому устанавливать его глобально не нужно.

Конфигурация Supabase уже находится в `supabase/config.jsonc`. Запустите локальный Supabase из корня репозитория:

```bash
pnpm dlx supabase start
```

После этого запустите приложения и локальную PostgreSQL для `warehouses`:

```bash
docker compose up --build
```

В compose `documents` подключается к базе Supabase через `host.docker.internal:54322`, поэтому отдельный `.env` для запуска через Docker Compose не требуется. Сервисы будут доступны по адресам `http://localhost:3000/api` и `http://localhost:3001/api`. Supabase Studio доступен по адресу `http://localhost:54323`.

Остановите приложения и Supabase командами:

```bash
docker compose down
pnpm dlx supabase stop
```

## Docker

Сборка образов выполняется из корня репозитория:

```bash
docker build -f apps/documents/Dockerfile -t company-documents .
docker build -f apps/warehouses/Dockerfile -t company-warehouses .
```

## Структура

- `apps/documents` — сервис документов;
- `apps/warehouses` — сервис складов;
- `packages` — место для технических общих библиотек, если они действительно потребуются;
- `plans` — планы задач.
