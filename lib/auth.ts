export const AUTH_TOKEN_KEY = 'access_token';
export const USER_DATA_KEY = 'user_data';

export interface UserData {
  phone: undefined;
  email: string;
  id: string;
  name: string;
  userEmail: string;
}

export const authUtils = {
  // Token management
  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    }
  },

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(AUTH_TOKEN_KEY);
    }
    return null;
  },

  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  },

  // User data management
  setUserData(userData: UserData): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    }
  },

  getUserData(): UserData | null {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(USER_DATA_KEY);
      if (data) {
        try {
          return JSON.parse(data);
        } catch {
          return null;
        }
      }
    }
    return null;
  },

  removeUserData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(USER_DATA_KEY);
    }
  },

  // Combined operations
  login(token: string, userData: UserData): void {
    this.setToken(token);
    this.setUserData(userData);
  },

  logout(): void {
    this.removeToken();
    this.removeUserData();
  },

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  },

  // Email validation
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation
  isValidPassword(password: string): boolean {
    return password.length >= 6;
  },

  // Phone validation (basic)
  isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
  },
};