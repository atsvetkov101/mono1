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

- `documents` использует Supabase PostgreSQL.
- `warehouses` использует PostgreSQL.

Для локальной конфигурации скопируйте соответствующий `.env.example` в `.env`. Настоящие секреты не должны попадать в репозиторий.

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
