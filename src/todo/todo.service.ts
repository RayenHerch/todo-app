import { UserService } from './../user/user.service';
import { TodoRepository } from 'src/todo/repo/todo.repository';
import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from 'src/todo/entities/todo.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

// todo: add todo based on user id
// todo: find all todos based on user id => Not Completed
// todo: find all todos based on user id => Completed
// todo: mark todo as completed  => based on todo id
// todo: delete todo based on todo id

@Injectable()
export class TodoService {
  
  constructor(
    @InjectRepository(Todo)  // ← DOIT DIRE "Todo" PAS "TodoRepository"
    private todoRepository: Repository<Todo>,
    private userService: UserService,){}

  async create(createTodoDto: CreateTodoDto , userId : number) {
    let todo : Todo = new Todo();
    todo.title = createTodoDto.title;
    todo.date = new Date().toLocaleString();
    todo.completed = false;
    todo.user = await this.userService.findUserById(userId);

    return this.todoRepository.save(todo);
  }

  findAllTodoByUserNotCompleted(userId: number) {
    //userId not completed
    return this.todoRepository.find({
    relations: ['user'],
    where: {
      user: { id: userId },
      completed: false,
    },
  });
  }

  findAllTodoByUserCompleted(userId: number) {
    //userId not completed
    return this.todoRepository.find({
    relations: ['user'],
    where: {
      user: { id: userId },
      completed: true,
    },
  });
  }

  update(todoId: number) {
    return this.todoRepository.update(todoId, {completed : true});
  }

  remove(todoId: number) {
    return this.todoRepository.delete(todoId);
  }
}
