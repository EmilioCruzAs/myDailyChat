import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserSeed {
  constructor(private prismaService: PrismaService) {}
  async seedUsers() {
    console.log('Seeding users...');

    const passwordHash = await bcrypt.hash('password123', 10);

    const users = [
      {
        email: 'admin@example.com',
        username: 'admin',
        passwordHash,
        status: 'active',
      },
      {
        email: 'user1@example.com',
        username: 'user1',
        passwordHash,
        status: 'active',
      },
      {
        email: 'user2@example.com',
        username: 'user2',
        passwordHash,
        status: 'active',
      },
    ];

    for (const user of users) {
      await this.prismaService.user.createMany({
        data: user,
        skipDuplicates: true,
      });
    }

    console.log('Users seeded successfully.');
  }
}
