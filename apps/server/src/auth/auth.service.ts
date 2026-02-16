import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    async validateUser(email: string, pass: string): Promise<any> {
        // Demo implementation - check against mock or DB
        if (email === 'demo@lolcopilot.com' && pass === 'password123') {
            return { id: '1', email, name: 'Summoner Demo' };
        }
        return null;
    }

    async generateTokens(user: any) {
        return {
            user,
            accessToken: 'mock_access_token_' + Date.now(),
            refreshToken: 'mock_refresh_token_' + Date.now(),
        };
    }

    async refreshTokens(token: string) {
        // Validate refresh token and return new pair
        return {
            accessToken: 'new_mock_access_token_' + Date.now(),
            refreshToken: 'new_mock_refresh_token_' + Date.now(),
        };
    }
}
