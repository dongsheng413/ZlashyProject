import dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BootStrap } from './cluster';
import { NestExpressApplication } from '@nestjs/platform-express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const { ENVIRONMENT: env, EVENT_MAX_LISTENER: maxListener } = process.env;

export class BackendBootstrap {
  static async start() {
    process.setMaxListeners(Number.parseInt(maxListener || '20'));

    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    // Swagger / OpenAPI setup
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Zlashy Project API')
      .setDescription('Zlashy Project - Management API')
      .setVersion('1.0')
      .addBasicAuth({ type: 'http', scheme: 'basic' }, 'basic')
      .build();

    const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, swaggerDocument);

    if (env === 'local') {
      app.use(cors());
    }

    //解析 URL 编码的请求体
    app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
    app.use(bodyParser.json({ limit: '10mb' }));

    await app.listen(process.env.PORT, '0.0.0.0');
  }
}

if (env === 'local') {
  process.env.PORT = '5001';
}

BootStrap(BackendBootstrap);
