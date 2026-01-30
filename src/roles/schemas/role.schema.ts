import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Permission } from 'src/permissions/schemas/permissions.schema';

@Schema()
export class Role {
  @Prop({ required: true, unique: true, lowercase: true })
  name!: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: Permission.name }] })
  permissions!: Types.ObjectId[];
}

export const RoleSchema = SchemaFactory.createForClass(Role);
