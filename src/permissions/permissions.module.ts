import { Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Permission, PermissionSchema } from './schemas/permissions.schema';
import { PermissionSeeder } from 'src/common/seed/permission.seed';
import { UsersModule } from '../users/users.module';
import { PermissionGuard } from 'src/common/guards/permission.guard';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Permission.name, schema: PermissionSchema },
    ]),
    UsersModule,
  ],
  providers: [PermissionsService, PermissionSeeder, PermissionGuard],
  controllers: [PermissionsController],
  exports: [PermissionGuard],
})
export class PermissionsModule {}
