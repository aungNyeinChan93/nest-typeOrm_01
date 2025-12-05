/* eslint-disable prettier/prettier */
import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUser, type CreateUser } from './users.schema';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
  ) { }

  async create(createUserDto: CreateUser) {
    const user = await this.userRepo.save(createUserDto)
    return user;
  }

  async findAll(): Promise<User[]> {
    const users = await this.userRepo.find({
      order: { id: 'DESC' },
    })
    return users;
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id } })
    if (!user) throw new HttpException('user not found', HttpStatus.NOT_FOUND || 400);
    return user;
  }

  async update(id: number, updateUserDto: UpdateUser) {
    const updateUser = await this.userRepo.update({ id }, updateUserDto);
    if (!updateUser?.affected) throw new NotFoundException();
    return this.userRepo.findOne({ where: { id } })
  }

  async remove(id: number) {
    const deleteUser = await this.userRepo.delete({ id })
    return deleteUser?.affected ? null : new HttpException('user not found', 400);
  }
}
