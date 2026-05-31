import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, LoginCredentials, LoginDataResponse, LoginResponse, RegisterCredentials } from '../models/auth.model';
import { environment } from 'src/environments/environment.development';
import { User } from '../shared/models/User';
import { map, ReplaySubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private userSource = new ReplaySubject<User | null>(1);
  user$ = this.userSource.asObservable();

  constructor(private http: HttpClient) { }

  register(model: RegisterCredentials) {
    return this.http.post(`${environment.appUrl}/api/account/register`, model);
  }

  login(model: LoginCredentials) {
    return this.http.post<ApiResponse<LoginDataResponse>>(`${environment.appUrl}/api/account/login`, model).pipe(
      map((response) => {
        if (response.isSuccess && response.data) {
          const userData = response.data.user;
          const user: User = {
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            email: userData.email || '',
            jwtToken: response.data.token,
            refreshToken: response.data.refreshToken
          };

          this.setUser(user);
        }
        return response;
      })
    );
  }

  private setUser(user: User) {
    localStorage.setItem(environment.userKey, JSON.stringify(user));
    this.userSource.next(user);
  }



}
