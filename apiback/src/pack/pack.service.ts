import { HttpException, Injectable } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';


@Injectable()
export class PackService {
constructor(private prisma: PrismaService) {}

  async createPack(data: CreatePackDto) {
    return this.prisma.pack.create({
      data: {
        name: data.name,
        price : data.price,
        monthPrice :data.monthPrice,
        description : data.description
      },
    });
  }
async getPackById(id: string) {
   return await  this.prisma.pack.findUnique({
      where: { id},
    });
 
    
 
  }
  async deletePackById(id:string ){
      const findUser = await this.getPackById(id);
      if(!findUser) throw new HttpException('User not found',404);
      return this.prisma.pack.delete({where :{id}});
    }

  async updatePackById(id: string, data: UpdatePackDto) {
    const findUser = await this.getPackById(id);
    if (!findUser) {
      throw new HttpException('User not found', 404);
    }

    if (data.name) {
      const duplicateUser = await this.prisma.pack.findFirst({
        where: { name: data.name,id:{not:findUser.id}},
      });
      if (duplicateUser) {
        throw new HttpException('name already taken', 400);
      }
    }

      return this.prisma.pack.update({
      where: { id: id },
      data,
    });
  }
  async getAll() {
    return this.prisma.pack.findMany();
  }

}

    