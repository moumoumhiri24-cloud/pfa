import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreatePackDto } from './dto/create-pack.dto';
import { UpdatePackDto } from './dto/update-pack.dto';
import { PackService } from './pack.service';

@Controller('pack')
export class PackController {
  constructor(private readonly packService: PackService) {}

  @Post("add")
  create(@Body() createPackDto: CreatePackDto) {
    return this.packService.createPack(createPackDto);
  }

  @Get()
  findAll() {
    return this.packService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.packService.getPackById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePackDto: UpdatePackDto) {
    return this.packService.updatePackById(id, updatePackDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.packService.deletePackById(id);
  }
}
