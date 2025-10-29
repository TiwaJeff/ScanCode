import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private apiUrl = 'http://localhost:3000/auth';
    private tokenKey = 'access_token';

    constructor(private http: HttpClient) { }

    login(credentials: { email: string; password: string }) {
   /*     return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
            tap((response: any) => {
                localStorage.setItem(this.tokenKey, response.access_token);
            })
        );*/
        console.log('hhj');
        return null;
    }

    logout() {
        localStorage.removeItem(this.tokenKey);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    getRole(): string | null {
        const token = this.getToken();
        if (!token) return null;
        const decoded: any = jwtDecode(token);
        return decoded.role || null;
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}
