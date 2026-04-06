import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class HashingService {
  private readonly saltRounds = 10;

  async hashValue(
    value: string,
    rounds: number = this.saltRounds,
  ): Promise<string> {
    return await bcrypt.hash(value, rounds);
  }

  async compareValue(value: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(value, hash);
  }
}
