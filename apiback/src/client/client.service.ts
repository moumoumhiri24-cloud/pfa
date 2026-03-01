import { HttpException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  constructor(private prisma: PrismaService) {}

  async createClient(data: CreateClientDto) {
    return this.prisma.client.create({
      data: {
        name: data.name,
        packId: data.packId,
        taxId: data.taxId,  
        phoneNumber: data.phoneNumber,  
        emailadress: data.emailadress,  
        adress: data.adress,    
        manager: data.manager,
        
      },
    });
  }

  async getAll() {
    return this.prisma.client.findMany({
      include: {
        pack: true, // <- inclut les infos du pack pour chaque client
      },
    });
  }

  async getClientById(id: string) {
    return this.prisma.client.findUnique({
      where: { id },
      include: { pack: true }, // <- inclut le pack ici aussi
    });
  }

  async deleteClientById(id: string) {
    const findClient = await this.getClientById(id);
    if (!findClient) {
      throw new HttpException('Client not found', 404);
    }

    return this.prisma.client.delete({
      where: { id },
    });
  }

  async updateClientById(id: string, data: UpdateClientDto) {
    const findClient = await this.getClientById(id);
    if (!findClient) {
      throw new HttpException('Client not found', 404);
    }

    if (data.name) {
      const duplicateClient = await this.prisma.client.findFirst({
        where: { name: data.name },
      });

      if (duplicateClient) {
        throw new HttpException('Name already taken', 400);
      }
    }

    return this.prisma.client.update({
      where: { id },
      data,
    });
  }


}
