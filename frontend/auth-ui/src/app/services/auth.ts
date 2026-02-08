import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { jwtDecode } from 'jwt-decode';

export interface LoginResponse {
  token: string;
}

export interface JwtPayload {
  unique_name?: string;
  sub?: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  //REGISTER
  register(data: { username: string; password: string }) {
    return this.http.post(
      `${this.apiUrl}/auth/register`,
      data,
      { responseType: 'text' } // backend ส่ง string
    );
  }

  //LOGIN
  login(data: { username: string; password: string }) {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/auth/login`,
      data
    );
  }

  //TOKEN
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  //DECODE JWT
  getUserFromToken() {
    const token = this.getToken();
    if (!token) return null;

    const decoded = jwtDecode<JwtPayload>(token);
    return {
      username: decoded.unique_name
    };
  }

  //PROTECTED API
  getMe() {
    return this.http.get<any>(`${this.apiUrl}/auth/me`);
  }
}
