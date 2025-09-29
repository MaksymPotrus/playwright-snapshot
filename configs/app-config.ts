import * as dotenv from 'dotenv';

dotenv.config();

export class AppConfig {
    static readonly env = process.env.ENV || 'development';

    static readonly baseUrl = (() => {
        switch (AppConfig.env) {
            case 'stage':
                return 'https://www.saucedemo.com';
            case 'prod':
                return 'https://www.saucedemo.com';
            default:
                return 'http://localhost:3000';
        }
    })();

    static readonly userRole = (process.env.USER_ROLE || 'USER').toUpperCase();

    static readonly credentials = {
        email: process.env.EMAIL || '',
        password: process.env.PASSWORD || '',
    };
}
