import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() body: any) {
        const user = await this.authService.validateUser(body.email, body.password);
        if (!user) throw new UnauthorizedException('Invalid credentials');
        return this.authService.generateTokens(user);
    }

    @Post('refresh')
    async refresh(@Body('refreshToken') token: string) {
        return this.authService.refreshTokens(token);
    }
}
