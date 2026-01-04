import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRepository } from './repo/user.repository';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),  // ← User barkou, mouch UserRepository!
  ],
  controllers: [UserController],
  providers: [UserService, UserRepository],  // ← UserRepository fel providers
  exports: [UserService],
})
export class UserModule {}