import { Injectable } from '@nestjs/common';

export interface ActiveSession {
  socketId: string;
  userId: string;
  groupIds: string[];
  connectedAt: Date;
}

@Injectable()
export class ActiveSessionsService {
  private readonly sessions = new Map<string, ActiveSession>();

  add(socketId: string, userId: string): ActiveSession {
    const session: ActiveSession = {
      socketId,
      userId,
      groupIds: [],
      connectedAt: new Date(),
    };
    this.sessions.set(socketId, session);
    return session;
  }

  find(socketId: string): ActiveSession | null {
    return this.sessions.get(socketId) ?? null;
  }

  findByUserId(userId: string): ActiveSession | null {
    for (const session of this.sessions.values()) {
      if (session.userId === userId) return session;
    }
    return null;
  }

  joinGroup(socketId: string, groupId: string): boolean {
    const session = this.sessions.get(socketId);
    if (!session) return false;
    if (!session.groupIds.includes(groupId)) {
      session.groupIds.push(groupId);
    }
    return true;
  }

  leaveGroup(socketId: string, groupId: string): boolean {
    const session = this.sessions.get(socketId);
    if (!session) return false;
    session.groupIds = session.groupIds.filter((id) => id !== groupId);
    return true;
  }

  remove(socketId: string): boolean {
    return this.sessions.delete(socketId);
  }

  getSocketsInGroup(groupId: string): string[] {
    const sockets: string[] = [];
    for (const session of this.sessions.values()) {
      if (session.groupIds.includes(groupId)) {
        sockets.push(session.socketId);
      }
    }
    return sockets;
  }

  getActiveSessions(): ActiveSession[] {
    return [...this.sessions.values()];
  }

  getActiveCount(): number {
    return this.sessions.size;
  }
}
