import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const normalized = String(password).trim();

    const isPasswordValid = await bcrypt.compare(normalized, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateToken(user);
  }

  async signup(email: string, password: string, name: string) {
    const existingUser = await this.usersService.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const normalized = String(password).trim();

    const hashedPassword = await bcrypt.hash(normalized, 10);

    await this.usersService.create({
      email,
      password: hashedPassword,
      name,
    });

    return {
      message: 'User Registered successfully',
    };
  }

  private generateToken(user: any) {
    const payload = {
      sub: user._id,
      role: user.role,
      email: user.email,
      permissions: user.permissions,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
