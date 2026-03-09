import { UseGuards } from '@nestjs/common';
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ActiveSessionsService } from 'src/core/services/active-sessions.service';
import { MessageBufferService } from 'src/core/services/message-buffer.service';
import { MessagesService } from 'src/features/messages/messages.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly activeSessions: ActiveSessionsService,
    private readonly messageBuffer: MessageBufferService,
    private readonly messageService: MessagesService,
  ) {}

  @SubscribeMessage('register')
  handleRegister(
    @MessageBody() data: { userId: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const session = this.activeSessions.add(socket.id, data.userId);
    console.log(`[+] Session registered: ${socket.id} → ${data.userId}`);
    socket.emit('registered', session);
  }

  @SubscribeMessage('joinGroup')
  handleJoinGroup(
    @MessageBody() data: { groupId: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const joined = this.activeSessions.joinGroup(socket.id, data.groupId);
    if (joined) {
      socket.join(data.groupId);
      console.log(`[~] ${socket.id} joined group ${data.groupId}`);
    }
    return { event: 'joinedGroup', groupId: data.groupId, success: joined };
  }

  @SubscribeMessage('leaveGroup')
  handleLeaveGroup(
    @MessageBody() data: { groupId: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const left = this.activeSessions.leaveGroup(socket.id, data.groupId);
    if (left) {
      socket.leave(data.groupId);
      console.log(`[-] ${socket.id} left group ${data.groupId}`);
    }
    return { event: 'leftGroup', groupId: data.groupId, success: left };
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() data: { groupId: string; content: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const session = this.activeSessions.find(socket.id);
    if (!session) return { error: 'No active session' };

    const payload = {
      userId: session.userId,
      groupId: data.groupId,
      content: data.content,
      sentAt: new Date(),
    };

    const message = await this.messageService.create({
      ...payload,
    });

    this.messageBuffer.push(data.groupId, payload);

    this.server.to(data.groupId).emit('newMessage', payload);
    return { event: 'messageSent', ...payload };
  }

  @SubscribeMessage('getBufferedMessages')
  handleGetBufferedMessages(@MessageBody() data: { groupId: string }) {
    const messages = this.messageBuffer.getAll(data.groupId);
    console.log(messages);

    return { event: 'bufferedMessages', groupId: data.groupId, messages };
  }

  @SubscribeMessage('onUsersConnected')
  handleOnUsersConnected(@ConnectedSocket() socket: Socket) {
    const usersConnected = this.activeSessions.getActiveSessions();
    console.log(socket);

    this.server.to(socket.id).emit('usersConnected', usersConnected);
  }

  handleDisconnect(@ConnectedSocket() socket: Socket) {
    const removed = this.activeSessions.remove(socket.id);
    if (removed) {
      console.log(`[-] Session removed: ${socket.id}`);
    }
    console.log(`Active sessions: ${this.activeSessions.getActiveCount()}`);
    this.server.emit('usersConnected', this.activeSessions.getActiveSessions());
  }
}
