/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateSnackDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNumber()
  calories: number;

  @IsNotEmpty()
  @IsString()
  flavor: string;

  @IsBoolean()
  isVegan: boolean;
}
