/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { CreateUser } from './../users.schema';
import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class CreateUserPipe implements PipeTransform {

  constructor(
    private schema: ZodType<CreateUser>
  ) { }


  async transform(value: CreateUser, _metadata: ArgumentMetadata) {
    const { success, data: user, error } = await this.schema.safeParseAsync(value)
    if (!success) {
      throw new BadRequestException(JSON.parse(error?.message))
      // throw new BadRequestException((error?.format()))
    }
    return user;
  }
}
