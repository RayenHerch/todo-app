import { UserRepository } from './repo/user.repository';
import { Injectable, Delete } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'src/user/entities/user.entity';
import { Constants } from 'src/utils/constants';

@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  create(createUserDto: CreateUserDto) {
    let user: User = new User();
    user.email = createUserDto.email;
    user.firstName = createUserDto.firstName;
    user.lastName = createUserDto.lastName;
    user.password = createUserDto.password;
    user.role = Constants.ROLES.NORMAL_ROLE;
    return this.userRepository.save(user);
  }

  findUserById(id:number) {
    return this.userRepository.findOneOrFail({where: { id: id}});
  }

  findAll() {
    return this.userRepository.find();
  }

  findUserByEmail(email : string){
    return this.userRepository.findOneOrFail({where : {email : email}});
  }

  remove(id: number) {
    return this.userRepository.delete(id);
  }
}
