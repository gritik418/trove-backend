import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { EMAIL_QUEUE } from './constants/email.constants';
import { EmailProducer } from './producers/email.producer';
import { QueueProducer } from './producers/queue.producer';
import { DirectProducer } from './producers/direct.producer';

const useQueue = process.env.USE_QUEUE === 'true';

@Module({
  imports: [
    ...(useQueue
      ? [
          BullModule.registerQueue({
            name: EMAIL_QUEUE,
          }),
        ]
      : []),
  ],
  providers: [
    {
      provide: EmailProducer,
      useClass: useQueue ? QueueProducer : DirectProducer,
    },
  ],
  exports: [],
})
export class EmailModule {}
