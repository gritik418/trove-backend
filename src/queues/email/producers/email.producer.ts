import { Injectable } from '@nestjs/common';
import { VerificationEmailDto } from '../dto/verification-email.dto';

@Injectable()
export abstract class EmailProducer {
  abstract sendVerificationEmail(data: VerificationEmailDto): Promise<boolean>;
}
