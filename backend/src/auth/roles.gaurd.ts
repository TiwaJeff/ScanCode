import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { Utilisateur } from 'src/utilisateur/utilisateur.entity';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Récupère les rôles exigés de la route
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true; 
    }

    const { Utilisateur } = context.switchToHttp().getRequest();

    // Vérifie si le Utilisateur a un des rôles demandés
    return requiredRoles.some((role) => Utilisateur?.role === role);
  }
}
