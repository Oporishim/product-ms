import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { MicroserviceRpcExceptionFilter } from './filters/rpc-exception.filter';
import { MicroserviceHttpExceptionFilter } from './filters/http-exception.filter';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const configService = appContext.get(ConfigService);

  const rabbitUrl = configService.get<string>('RABBITMQ_URL');
  const rabbitQueue = configService.get<string>('RABBITMQ_QUEUE');

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rabbitUrl!],
        queue: rabbitQueue!,
        queueOptions: {
          durable: false,
        },
      },
    },
  );

  app.useGlobalFilters(new MicroserviceRpcExceptionFilter());
  app.useGlobalFilters(new MicroserviceHttpExceptionFilter());

  await app.listen();

  console.log(`Product Service running. Listening on queue: ${rabbitQueue}`);
}
void bootstrap();
