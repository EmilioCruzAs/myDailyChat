import { Injectable } from '@nestjs/common';

export interface BufferedMessage {
  userId: string;
  content: string;
  sentAt: Date;
}

@Injectable()
export class MessageBufferService {
  private readonly stacks = new Map<string, BufferedMessage[]>();
  private readonly MAX_SIZE = 50;

  private getStack(groupId: string): BufferedMessage[] {
    if (!this.stacks.has(groupId)) {
      this.stacks.set(groupId, []);
    }
    return this.stacks.get(groupId)!;
  }

  push(groupId: string, msg: BufferedMessage): void {
    const stack = this.getStack(groupId);
    stack.push(msg);
    //si supera el maximo, eliminar el mensaje mas antiguo
    if (stack.length > this.MAX_SIZE) {
      stack.shift();
    }
  }

  pop(groupId: string): BufferedMessage | null {
    const stack = this.getStack(groupId);
    return stack.pop() ?? null;
  }

  peek(groupId: string): BufferedMessage | null {
    const stack = this.getStack(groupId);
    return stack.length > 0 ? stack[stack.length - 1] : null;
  }

  getAll(groupId: string): BufferedMessage[] {
    return [...this.getStack(groupId)].reverse();
  }

  size(groupId: string): number {
    return this.getStack(groupId).length;
  }

  clear(groupId: string): void {
    this.stacks.set(groupId, []);
  }
}
