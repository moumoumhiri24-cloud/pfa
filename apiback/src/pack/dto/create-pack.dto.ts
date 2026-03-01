import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePackDto { 
  @IsString()
  name: string;          

  @IsNumber()
  price: number;          

  @IsNumber()
  monthPrice: number;     

  @IsString()
  description: string;
}
