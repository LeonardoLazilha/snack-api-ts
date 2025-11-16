import { Module } from '@nestjs/common';
import { SnacksService } from './snacks.service';
import { SnacksController } from './snacks.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SnackSchema } from './schemas/snack.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Snack', schema: SnackSchema }]),
  ],
  controllers: [SnacksController],
  providers: [SnacksService],
})
export class SnacksModule {}
