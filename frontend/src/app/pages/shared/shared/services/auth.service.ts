import {
  EventEmitter,
  Injectable,
  Output,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { BehaviorSubject } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';
import { User } from '../models/user.model';
import { isPlatformBrowser } from '@angular/common';

const secretKey = 'super-secret';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  @Output() change: EventEmitter<string> = new EventEmitter();

  private _isLoggedIn = new BehaviorSubject<boolean>(false);
  private _activeUser = new BehaviorSubject<User | null>(null);

  authStatus = this._isLoggedIn.asObservable();
  activeUser = this._activeUser.asObservable();

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    // Initialisation sécurisée
    if (this.isBrowser) {
      this._isLoggedIn.next(this.isLoggedIn());
      this._activeUser.next(this.getUserInformation());
    }
  }
  // auth.service.ts
  getUser() {
    const user = localStorage.getItem('user'); // Ou 'userData' selon votre clé
    return user ? JSON.parse(user) : null;
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;

    const jwtHelper = new JwtHelperService();
    const token = localStorage.getItem('TK');

    if (!token) return null;

    try {
      const decryptedToken = this.decrypt(token);
      return !jwtHelper.isTokenExpired(decryptedToken)
        ? decryptedToken
        : this.logoutAndReturnNull();
    } catch {
      return this.logoutAndReturnNull();
    }
  }

  signin(token: string): void {
    if (!this.isBrowser) return;

    localStorage.setItem('TK', this.encrypt(token));
    this.updateAuthStatus(true);
  }

  refreshToken(token: string): void {
    if (!this.isBrowser) return;

    localStorage.setItem('TK', this.encrypt(token));
    this.updateLoggedInUser();
  }

  logout(): void {
    if (!this.isBrowser) return;

    localStorage.removeItem('TK');
    this.updateAuthStatus(false);
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser) return false;

    const jwtHelper = new JwtHelperService();
    const token = localStorage.getItem('TK');

    if (!token) return false;

    try {
      return !jwtHelper.isTokenExpired(this.decrypt(token));
    } catch {
      localStorage.removeItem('TK');
      return false;
    }
  }

  getUserInformation(): User | null {
    if (!this.isBrowser) return null;

    const jwtHelper = new JwtHelperService();
    const token = localStorage.getItem('TK');
    console.log('Token brut trouvé dans le storage :', token); // 👈 Ajoutez ceci pour tester

    if (!token) return null;

    try {
      const decryptedToken = this.decrypt(token);
      return !jwtHelper.isTokenExpired(decryptedToken)
        ? (jwtHelper.decodeToken(decryptedToken) as User)
        : this.logoutAndReturnNull();
    } catch {
      return this.logoutAndReturnNull();
    }
  }

  private updateAuthStatus(value: boolean): void {
    this._isLoggedIn.next(value);
    this.updateLoggedInUser();
  }

  private updateLoggedInUser(): void {
    this._activeUser.next(this.getUserInformation());
  }

  private encrypt(data: string): string {
    return CryptoJS.AES.encrypt(
      JSON.stringify(data),
      secretKey.trim(),
    ).toString();
  }

  private decrypt(textToDecrypt: string): string {
    return JSON.parse(
      CryptoJS.AES.decrypt(textToDecrypt, secretKey.trim()).toString(
        CryptoJS.enc.Utf8,
      ),
    );
  }

  private logoutAndReturnNull(): null {
    this.logout();
    return null;
  }
}
