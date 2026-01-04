import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class UserRepository {
  findOneOrFail(options: any) {
    return this.repo.findOneOrFail(options);
  }
  delete(id: number) {
    return this.repo.delete(id);
  }

  find() {
    return this.repo.find();
  }
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  save(user: User) {
    return this.repo.save(user);
  }

}