import { Injectable } from '@nestjs/common';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { CreatePropertyDto } from './properties.schema';

@Injectable()
export class PropertiesService {
  create(createPropertyDto: CreatePropertyDto) {
    return { createPropertyDto };
  }

  findAll() {
    return `This action returns all properties`;
  }

  findOne(id: number) {
    return `This action returns a #${id} property`;
  }

  update(id: number, updatePropertyDto: UpdatePropertyDto) {
    return `This action updates a #${id} property`;
  }

  remove(id: number) {
    return `This action removes a #${id} property`;
  }
}
