import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { TodoService } from './todo.service';
import { TodoController } from './todo.controller';
import { TodoRepository } from 'src/todo/repo/todo.repository';
import { UserModule } from 'src/user/user.module';
import { Todo } from 'src/todo/entities/todo.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Todo]),  // ← CHANGE ICI : Todo au lieu de TodoRepository
    UserModule
  ],
  controllers: [TodoController],
  providers: [TodoService],
  exports: [TodoService],
})
export class TodoModule {}
