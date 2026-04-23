import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { RoleGuard } from '../common/guards/role.guard';
import { ParsePositiveIntPipe } from '../common/pipes/parse-positive-int.pipe';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  findAll() {
    return this.taskService.findAll();
  }

  @UseGuards(RoleGuard)
  @Get(':id')
  findById(@Param('id', ParsePositiveIntPipe) id: number) {
    return this.taskService.findById(id);
  }
}
