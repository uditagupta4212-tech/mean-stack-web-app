import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  apiBaseUrl = environment.apiUrl;
  
  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  login(email: string, password: string){
    let body = {email,password}
    return this.http.post(`${this.apiBaseUrl}/auth/login`, body);
  }

  logOut(){
    localStorage.removeItem('token');
    this.router.navigate(['/'])
  }

  isLogin(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
