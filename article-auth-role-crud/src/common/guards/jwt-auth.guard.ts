import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TOKEN_PATTERN } from '../constants/auth.constant';
import { UserRole } from '../enums/user-role.enum';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const isSkipAuth = this.reflector.getAllAndOverride<boolean>('skipAuth', [
      ctx.getHandler(),
      ctx.getClass(),
    ]);

    if (isSkipAuth) {
      return true;
    }

    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers['authorization'];

    if (!auth || !auth.startsWith('Bearer ')) {
      throw new UnauthorizedException({ code: 'UNAUTHENTICATED', message: 'Missing Bearer token' });
    }

    const token = auth.slice(7);
    const match = token.match(TOKEN_PATTERN);

    if (!match) {
      throw new UnauthorizedException({ code: 'UNAUTHENTICATED' });
    }

    req.user = { id: Number(match[2]), role: match[1] as UserRole };
    console.log(`[JWT] user=${req.user.role}#${req.user.id}`);

    return true;
  }
}
