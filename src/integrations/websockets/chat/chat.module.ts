import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { MessagesService } from 'src/features/messages/messages.service';

@Module({
  providers: [ChatGateway, MessagesService],
})
export class ChatGatewayModule {}
