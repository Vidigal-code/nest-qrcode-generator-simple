import { Module } from '@nestjs/common';
import { QrcodeModule } from './qrcode/qrcode.module';

@Module({
  imports: [QrcodeModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
