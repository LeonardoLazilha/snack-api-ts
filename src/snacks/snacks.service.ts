import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSnackDto } from './dto/create-snack.dto';
import { UpdateSnackDto } from './dto/update-snack.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Snack, SnackDocument } from './schemas/snack.schema';
import { Model } from 'mongoose';

@Injectable()
export class SnacksService {
  constructor(
    @InjectModel(Snack.name) private snackModel: Model<SnackDocument>,
  ) {}

  async create(dto: CreateSnackDto): Promise<Snack> {
    const snack = new this.snackModel(dto);
    return snack.save();
  }

  async findAll(): Promise<Snack[]> {
    return this.snackModel.find().exec();
  }

  async findOne(id: string): Promise<Snack> {
    const snack = await this.snackModel.findById(id).exec();
    if (!snack) throw new NotFoundException('Snack not found');
    return snack;
  }

  async update(id: string, dto: UpdateSnackDto): Promise<Snack> {
    const snack = await this.snackModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!snack) throw new NotFoundException('Snack não encontrado');
    return snack;
  }

  async remove(id: string): Promise<void> {
    const result = await this.snackModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Snack não encontrado');
  }
}
