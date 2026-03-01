import { Body, Controller, ForbiddenException, Get, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthDto } from "./dto/auth.dto";
import { GetUser } from "./decorator";
import { JwtGuard } from "./guard";


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}
  @Post('signup')
  async signup(@Body() dto: AuthDto) {
    const exists = await this.authService.find_user_by_email(dto.email);

    if (exists) {
      throw new ForbiddenException('User already exists');
    }

    return this.authService.signup(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('signin')
  async signin(@Body() dto: AuthDto) {
    return this.authService.signin(dto);
  }
  // ----------------------- Route protégée -----------------------
  @UseGuards(JwtGuard)
  @Get('protected')
  getProtected(@GetUser() user: any) {
    return {
      message: 'You have accessed a protected route!',
      user,
    };
  }
}