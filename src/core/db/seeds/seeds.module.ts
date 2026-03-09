import { Module, OnModuleInit } from '@nestjs/common';
import { UserSeed } from './user.seed';
import { groupSeed } from './group.seed';

@Module({
  providers: [UserSeed, groupSeed],
})
export class SeedsModule implements OnModuleInit {
  constructor(
    private userSeed: UserSeed,
    private groupSeed: groupSeed,
  ) {}

  async onModuleInit() {
    await this.userSeed.seedUsers();
    await this.groupSeed.seedGroups();
  }
}
