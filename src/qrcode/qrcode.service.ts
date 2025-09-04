import { Injectable } from '@nestjs/common';
import QRCode from 'qrcode';

@Injectable()
export class QrcodeService {
  async generateBuffer(text: string): Promise<Buffer> {
    return await QRCode.toBuffer(text, { type: 'png', width: 250, margin: 1 });
  }
}
