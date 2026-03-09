import { Global, Module } from '@nestjs/common';
import { ActiveSessionsService } from './active-sessions.service';
import { MessageBufferService } from './message-buffer.service';

@Global()
@Module({
  providers: [ActiveSessionsService, MessageBufferService],
  exports: [ActiveSessionsService, MessageBufferService],
})
export class ActiveSessionsModule {}
