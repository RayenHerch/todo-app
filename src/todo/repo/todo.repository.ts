import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from "src/todo/entities/todo.entity";
import { FindManyOptions, Repository, UpdateResult } from "typeorm";


@Injectable()
export class TodoRepository{
    update(todoId: number, data: Partial<Todo>): Promise<UpdateResult> {
    return this.repo.update(todoId, data);
  }
    delete(todoId: number) {
      return this.repo.delete(todoId);
    }
    find(options: FindManyOptions<Todo>) {
    return this.repo.find(options);
  }
    save(todo: Todo) {
      return this.repo.save(todo);
    }
    constructor(
        @InjectRepository(Todo)
        private repo: Repository<Todo>,
    ){}
}