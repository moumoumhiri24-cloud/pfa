import { IsString } from 'class-validator';

export class CreateClientDto {
  @IsString()
  name: string;

  @IsString()
  packId: string;

  @IsString()
  taxId: string;

  @IsString()
  phoneNumber: string;

  @IsString()
  emailadress: string;

  @IsString()
  adress: string;

  @IsString()
  manager: string;
}
