import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService} from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { TodoModule } from './todo/todo.module';

// todo: find all users
// todo: add user
// todo: delete user

// todo: add todo based on user id
// todo: find all todos based on user id => Not Completed
// todo: find all todos based on user id => Completed
// todo: mark todo as completed  => based on user id
// todo: delete todo based on user id

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.local.env']}),
    TypeOrmModule.forRootAsync({
      imports :[ConfigModule],
      inject : [ConfigService],
      useFactory : (configService : ConfigService) => ({
        type:"postgres",
        host : configService.get("DATABASE_HOST"),
        port : configService.get<number>("DATABASE_PORT"),
        username : configService.get("DATABASE_USERNAME"),
        password : configService.get("DATABASE_PASSWORD"),
        synchronize : configService.get<boolean>("DATABASE_SYNC"),
        logging : configService.get<boolean>("DATABASE_LOGGING"),
        database : configService.get("DATABASE_NAME"),
        entities: [__dirname + "/**/*.entity{.ts,.js}"],
      })
    }),
    UserModule,
    TodoModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
