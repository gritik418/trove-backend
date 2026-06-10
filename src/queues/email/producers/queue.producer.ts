import { Injectable } from '@nestjs/common';
import { EmailProducer } from './email.producer';
import { VerificationEmailDto } from '../dto/verification-email.dto';

@Injectable()
export class QueueProducer extends EmailProducer {
  async sendVerificationEmail(data: VerificationEmailDto): Promise<boolean> {
    console.log(data);
    return true;
  }
}
