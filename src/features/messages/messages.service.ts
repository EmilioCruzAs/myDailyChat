import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/db/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class MessagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMessageDto) {
    return this.prisma.message.create({
      data: {
        content: dto.content,
        user: { connect: { id: dto.userId } },
        group: { connect: { id: dto.groupId } },
      },
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
    });
  }

  async findAllByGroup(groupId: string) {
    return this.prisma.message.findMany({
      where: { groupId },
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }
}
