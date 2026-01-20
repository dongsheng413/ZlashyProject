import { TypeOrmModuleOptions } from '@nestjs/typeorm';

const {
  env: {
    DATABASE_TYPE: dbtype,
    DATABASE_HOST: host,
    DATABASE_PORT: port,
    DATABASE_USERNAME: username,
    DATABASE_PASSWORD: password,
    DATABASE_CONN_NAME: connName,
    DATABASE_NAME: database,
    DATABASE_SCHEMA: schema,
    DATABASE_INSTANCE: instance,
  },
} = process;

//可以切换数据库类型
const type: any = dbtype == 'postgres' ? 'postgres' : 'mssql';

const DATABASE_CONFIGS: TypeOrmModuleOptions[] = [
  {
    name: connName,
    database,
    host,
    extra: instance
      ? { instanceName: instance }
      : {
          options: {
            encrypt: false,
          },
        },
    schema,
    password,
    port: parseInt(port, 10),
    synchronize: false, //数据库结构同步,
    logging: true,
    type: type,
    username,
    connectionTimeout: 120000,
    requestTimeout: 1080000,
    autoLoadEntities: true,
  },
];

export const DATABASE_CONFIG: TypeOrmModuleOptions[] = DATABASE_CONFIGS;
