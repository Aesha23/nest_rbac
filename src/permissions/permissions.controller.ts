import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PermissionsService } from './permissions.service';
import { PermissionGuard } from 'src/common/guards/permission.guard';

@Controller('permissions')
@UseGuards(AuthGuard('jwt'))
export class PermissionsController {
  constructor(private permissionService: PermissionsService) {}

  @UseGuards(AuthGuard('jwt'), PermissionGuard)
  @Get()
  getAll() {
    return this.permissionService.findAll();
  }
}
