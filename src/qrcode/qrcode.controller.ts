import { Controller, Get, Query, Res } from '@nestjs/common';
import { QrcodeService } from './qrcode.service';
import type { Response } from 'express';

@Controller('qrcode')
export class QrcodeController {
  constructor(private readonly qrcodeService: QrcodeService) {}

  @Get()
  async getQrCode(@Query('text') text: string, @Res() res: Response) {
    if (!text) {
      return res.status(400).json({ error: 'Missing "text" query parameter' });
    }

    const image = await this.qrcodeService.generateBuffer(text);

    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': 'inline; filename="qrcode.png"',
    });

    res.send(image);
  }
}
