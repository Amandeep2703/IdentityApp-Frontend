export interface User{
    firstName:string;
    lastName:string;
    jwtToken:string;
    email:string;
    refreshToken?:string;
}

export interface UserInfo {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}
