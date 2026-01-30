import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Permission } from 'src/permissions/schemas/permissions.schema';
import { PERMISSIONS } from '../constants/permissions';

@Injectable()
export class PermissionSeeder implements OnApplicationBootstrap {
  constructor(
    @InjectModel(Permission.name)
    private permissionModel: Model<Permission>,
  ) {}

  async onApplicationBootstrap() {
    await this.seedPermissions();
  }

  async seedPermissions() {
    console.log('Seeding permissions...');

    const permissionList = Object.values(PERMISSIONS);

    const ops = permissionList.map((name) => ({
      updateOne: {
        filter: { name },
        update: { name },
        upsert: true,
      },
    }));

    await this.permissionModel.bulkWrite(ops);

    console.log('Permission seeding done');
  }
}
