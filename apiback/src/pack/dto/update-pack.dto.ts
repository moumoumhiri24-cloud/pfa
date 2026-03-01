import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePackDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  monthPrice?: number;

  @IsString()
  @IsOptional()
  description?: string;
}
