import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './core/db/prisma.service';
import { ActiveSessionsModule } from './core/services/active-sessions.module';
import { ChatGatewayModule } from './integrations/websockets/chat/chat.module';
import { UserGatewayModule } from './integrations/websockets/user/user.module';
import { UsersModule } from './features/users/users.module';
import { GroupsModule } from './features/groups/groups.module';

import { AuthModule } from './auth/auth.module';
import { SeedsModule } from './core/db/seeds/seeds.module';
import { PrismaModule } from './core/db/prisma.module';
import { MessagesModule } from './features/messages/messages.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ActiveSessionsModule,
    ChatGatewayModule,
    UserGatewayModule,
    UsersModule,
    GroupsModule,
    AuthModule,
    SeedsModule,
    MessagesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
