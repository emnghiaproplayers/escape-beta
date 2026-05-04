import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../enums/user-role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<UserRole[]>('roles', [
      ctx.getHandler(),
      ctx.getClass(),
    ]);

    if (!required || required.length === 0) {
      return true;
    }

    const req = ctx.switchToHttp().getRequest();
    if (!req.user) {
      throw new UnauthorizedException();
    }

    if (!required.includes(req.user.role)) {
      throw new ForbiddenException({ code: 'FORBIDDEN_ROLE', message: `Required role: ${required.join(',')}` });
    }

    console.log(`[ROLES] ok for ${req.user.role}`);
    return true;
  }
}
