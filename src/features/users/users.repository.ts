import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/db/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    email: string;
    username: string;
    passwordHash: string;
  }) {
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        username: data.username,
        passwordHash: data.passwordHash,
        status: 'active',
      },
      select: {
        id: true,
        email: true,
        username: true,
        createdAt: true,
        status: true,
      },
    });
  }

  async findUnique(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findFirst(data: { username: string; email: string }) {
    return this.prisma.user.findFirst({ where: data });
  }

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        createdAt: true,
        status: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async remove(id: string) {
    await this.prisma.user.delete({ where: { id } });
    return { message: `Usuario ${id} eliminado` };
  }
}
