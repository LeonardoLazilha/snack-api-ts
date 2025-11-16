import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SnackDocument = Snack & Document;

@Schema()
export class Snack {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  calories: number;

  @Prop({ required: true })
  flavor: string;

  @Prop({ required: true })
  isVegan: boolean;
}

export const SnackSchema = SchemaFactory.createForClass(Snack);
