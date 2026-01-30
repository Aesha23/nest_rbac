import { Controller, Post, Body, Get } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private rolesService: RolesService) {}

  @Post()
  createRole(@Body() dto: CreateRoleDto) {
    return this.rolesService.create(dto.name, dto.permissions);
  }

  @Get()
  getRoles() {
    return this.rolesService.findAll();
  }

  @Post('assign-permissions')
  assignPermissions(@Body() body: { roleId: string; permissionIds: string[] }) {
    return this.rolesService.assignPermissions(body.roleId, body.permissionIds);
  }
}
