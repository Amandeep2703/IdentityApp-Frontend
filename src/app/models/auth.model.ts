import { UserInfo } from "../shared/models/User";

// Generic API response wrapper matching C# ApiResponse<T>
export interface ApiResponse<T> {
  isSuccess: boolean;
  message: string;
  data?: T;
  errors?: any;
  traceId?: string;
  timestamp?: string;
}

// Login and Register payloads (request bodies)
export interface LoginCredentials {
  userName: string;
  password: string;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// What your backend sends inside Data for Auth-related responses
export interface AuthData {
  token: string;
  // add other fields your backend might include, e.g.:
  // userId?: string;
  // roles?: string[];
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}
export interface LoginDataResponse {
  token: string;
  refreshToken: string;
  user: UserInfo;
}
