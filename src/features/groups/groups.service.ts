import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/db/prisma.service';
import { CreateGroupDto } from './dto/create-group.dto';

export interface GroupTreeNode {
  groupId: string;
  name: string;
  memberCount: number;
  children: GroupTreeNode[];
}

export interface MessageRaw {
  id: string;
  content: string;
  createdAt: Date;
  userId: string;
}

@Injectable()
export class GroupsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateGroupDto) {
    return this.prisma.group.create({
      data: {
        name: dto.name,
        ownerId: dto.ownerId,
      },
    });
  }

  async findAll() {
    return this.prisma.group.findMany({
      include: { _count: { select: { members: true } } },
    });
  }

  async findOne(id: string) {
    const group = await this.prisma.group.findUnique({
      where: { id },
      include: { _count: { select: { members: true } } },
    });
    if (!group) throw new NotFoundException(`Grupo ${id} no encontrado`);
    return group;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.group.delete({ where: { id } });
    return { message: `Grupo ${id} eliminado` };
  }

  async getMessagesSorted(groupId: string): Promise<MessageRaw[]> {
    await this.findOne(groupId);

    //Selecciono todos los mensajes de un grupo
    const messages = await this.prisma.message.findMany({
      where: { groupId },
      select: { id: true, content: true, createdAt: true, userId: true },
    });

    return this.quickSort(messages);
  }

  private quickSort(msgs: MessageRaw[]): MessageRaw[] {
    if (msgs.length <= 1) return msgs;

    const pivot = msgs[Math.floor(msgs.length / 2)];
    const left = msgs.filter(
      (m) => m.createdAt.getTime() > pivot.createdAt.getTime(),
    );
    const middle = msgs.filter(
      (m) => m.createdAt.getTime() === pivot.createdAt.getTime(),
    );
    const right = msgs.filter(
      (m) => m.createdAt.getTime() < pivot.createdAt.getTime(),
    );

    return [...this.quickSort(left), ...middle, ...this.quickSort(right)];
  }

  /**
   * Construye un arbol donde:
   *   - Raiz: el usuario
   *   - Nivel 1: grupos donde el usuario es DUEÑO
   *   - Nivel 2: grupos donde el usuario es MIEMBRO
   *
   * La distinción owner/member refleja la jerarquia natural del chat.
   *
   * GET /groups/tree/:userId
   */
  async getUserGroupsTree(userId: string): Promise<{
    userId: string;
    owned: GroupTreeNode[];
    member: GroupTreeNode[];
  }> {
    // Desde la base de datos traigo, todos los grupos que un usuario
    // ha creado, o mejor dicho es dueño
    const ownedGroups = await this.prisma.group.findMany({
      where: { ownerId: userId },
      include: { _count: { select: { members: true } } },
    });

    // Desde la base de datos traigo, todos los grupos a los que un usuario pertenece
    // pero no es dueño
    const memberGroups = await this.prisma.groupMember.findMany({
      where: { userId, group: { ownerId: { not: userId } } },
      include: {
        group: { include: { _count: { select: { members: true } } } },
      },
    });

    const toNode = (g: {
      id: string;
      name: string;
      _count: { members: number };
    }): GroupTreeNode => ({
      groupId: g.id,
      name: g.name,
      memberCount: g._count.members,
      children: [],
    });

    return {
      userId,
      owned: ownedGroups.map(toNode),
      member: memberGroups.map((gm) => toNode(gm.group)),
    };
  }
}
