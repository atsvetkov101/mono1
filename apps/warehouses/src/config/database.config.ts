import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';

export function createDatabaseOptions(
  configService: ConfigService,
): SequelizeModuleOptions {
  const databaseUrl = configService.getOrThrow<string>('DATABASE_URL');
  const useSsl = configService.get('DATABASE_SSL') === 'true';

  return {
    autoLoadModels: true,
    dialect: 'postgres',
    dialectOptions: useSsl
      ? {
          ssl: {
            rejectUnauthorized: false,
            require: true,
          },
        }
      : undefined,
    logging: false,
    synchronize: false,
    uri: databaseUrl,
  };
}
