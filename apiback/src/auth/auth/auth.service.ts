import { ForbiddenException, Injectable } from '@nestjs/common';
import { AuthDto } from './dto/auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon from 'argon2';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async signup(dto: AuthDto) {
    const hash = await argon.hash(dto.password);
    console.log(dto); // 👈 ADD THIS

    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hash,
          name: dto.name,
          role: dto.role || 'USER',
        },
      });

      return this.signToken(
        user.id,
        user.email,
        user.role,
        user.name,
      );
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ForbiddenException('Email already exists');
      }
      throw error;
    }
  }

  async signin(dto: AuthDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new ForbiddenException('Credentials incorrect');

    const pwMatches = await argon.verify(user.password, dto.password);

    if (!pwMatches) throw new ForbiddenException('Credentials incorrect');

    return this.signToken(
      user.id,
      user.email,
      user.role,
      user.name,
    );
  }

  async signToken(
    userId: string,
    email: string,
    role: string | null,
    name: string, // 👈 Ajoutez ceci
  ): Promise<{ access_token: string }> {
    const payload = {
      sub: userId,
      email,
      role,
      nom: name, // 👈 Ajouté au token
    };

    const secret = this.config.get('JWT_SECRET');
    /*kol 15min token yetbdel*/
    const token = await this.jwt.signAsync(payload, {
      expiresIn: '15m',
      secret: secret, // 👈 LE SECRET DOIT ÊTRE ICI
    });

    return { access_token: token };
  }

  async find_user_by_email(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}
