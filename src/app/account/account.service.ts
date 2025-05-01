import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginCredentials, RegisterCredentials } from '../models/auth.model';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  constructor(private http: HttpClient) { }

  register(model:RegisterCredentials){
    return this.http.post(`${environment.appUrl}/api/account/register`,model);
  }

  login(model:LoginCredentials){
    return this.http.post(`${environment.appUrl}/api/account/login`,model);
  }

}
