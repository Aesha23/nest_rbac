import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Role } from './schemas/role.schema';
import { Model } from 'mongoose';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Role.name)
    private roleModel: Model<Role>,
  ) {}

  async create(name: string, permissionIds: string[]) {
    return this.roleModel.create({
      name,
      permissions: permissionIds,
    });
  }

  async assignPermissions(roleId: string, permissionIds: string[]) {
    return this.roleModel.findByIdAndUpdate(
      roleId,
      { permissions: permissionIds },
      { new: true },
    );
  }

  findAll() {
    return this.roleModel.find();
  }
}
