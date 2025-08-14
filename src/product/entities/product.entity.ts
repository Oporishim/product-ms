import { prop } from '@typegoose/typegoose';
import { Document } from 'mongoose';
import { Schema, SchemaFactory } from '@nestjs/mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @prop({ required: true })
  name: string;

  @prop({ required: true })
  price: number;

  @prop({ required: true })
  userId: number;

  @prop({ default: Date.now })
  createdAt?: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
// ProductSchema.set('collection', 'products');
