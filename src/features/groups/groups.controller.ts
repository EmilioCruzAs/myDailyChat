import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  create(@Body() createGroupDto: CreateGroupDto) {
    return this.groupsService.create(createGroupDto);
  }

  @Get()
  findAll() {
    return this.groupsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.groupsService.findOne(id);
  }

  // GET /groups/:id/messages — mensajes ordenados con QuickSort
  @Get(':id/messages')
  async getMessagesSorted(@Param('id') id: string) {
    const res = await this.groupsService.getMessagesSorted(id);
    console.log(res);
    return res;
  }

  // GET /groups/tree/:userId — arbol de grupos del usuario
  @Get('tree/:userId')
  getUserGroupsTree(@Param('userId') userId: string) {
    return this.groupsService.getUserGroupsTree(userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.groupsService.remove(id);
  }
}
