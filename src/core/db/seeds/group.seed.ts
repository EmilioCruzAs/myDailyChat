import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class groupSeed {
  constructor(private prismaService: PrismaService) {}

  async seedGroups() {
    console.log('Seeding groups...');

    const admin = await this.prismaService.user.findUnique({
      where: { email: 'admin@example.com' },
    });
    const user1 = await this.prismaService.user.findUnique({
      where: { email: 'user1@example.com' },
    });
    const user2 = await this.prismaService.user.findUnique({
      where: { email: 'user2@example.com' },
    });

    if (!admin || !user1 || !user2) {
      throw new Error('Users must be seeded before groups');
    }

    const groups = [
      {
        name: 'General Chat',
        ownerId: admin.id,
      },
      {
        name: 'Dev Team',
        ownerId: user1.id,
      },
    ];

    for (const groupData of groups) {
      const group = await this.prismaService.group.upsert({
        where: { id: groupData.ownerId + groupData.name },
        update: {},
        create: groupData,
      });

      // Add members to General Chat
      if (group.name === 'General Chat') {
        const members = [admin.id, user1.id, user2.id];
        for (const userId of members) {
          await this.prismaService.groupMember.upsert({
            where: {
              userId_groupId: {
                userId,
                groupId: group.id,
              },
            },
            update: {},
            create: {
              userId,
              groupId: group.id,
            },
          });
        }
      }
    }
  }
}
