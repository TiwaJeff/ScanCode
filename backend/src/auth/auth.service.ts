import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UtilisateurService } from '../utilisateur/utilisateur.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly utilisateurService: UtilisateurService,
        private readonly jwtService: JwtService,
    ) {}

    async validateutilisateur(email: string, password: string) {
        const utilisateur = await this.utilisateurService.findByEmail(email);
        if (utilisateur && await bcrypt.compare(password, utilisateur.password)) {
            const { password, ...result } = utilisateur;
            return result;
        }
        return null;
    }

    async login(utilisateur: any, password: string) {
        const payload = { email: utilisateur.email,role: utilisateur.role , sub: utilisateur.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}
