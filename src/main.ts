import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);

  console.log(
    '\n\x1b[32m%s\x1b[0m',
    'Creator by https://github.com/Vidigal-code',
  );
}
bootstrap();
