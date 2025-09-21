import { APP_CONFIG } from './config';

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  role?: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  company?: string;
  role?: string;
}

// Mock auth service - in production, this would connect to a real backend
export class AuthService {
  private static readonly DEMO_CREDENTIALS = {
    email: APP_CONFIG.demoCredentials.email,
    password: APP_CONFIG.demoCredentials.password,
    user: {
      id: 'demo-user-1',
      email: APP_CONFIG.demoCredentials.email,
      name: 'Demo User',
      company: 'Demo Company',
      role: 'Founder',
      createdAt: new Date('2024-01-01'),
    }
  };

  static async login(credentials: LoginCredentials): Promise<User> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (
      credentials.email === this.DEMO_CREDENTIALS.email &&
      credentials.password === this.DEMO_CREDENTIALS.password
    ) {
      localStorage.setItem('cfohelper_user', JSON.stringify(this.DEMO_CREDENTIALS.user));
      return this.DEMO_CREDENTIALS.user;
    }

    throw new Error('Invalid email or password');
  }

  static async signup(data: SignupData): Promise<User> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    if (data.password !== data.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      email: data.email,
      name: data.name,
      company: data.company,
      role: data.role,
      createdAt: new Date(),
    };

    localStorage.setItem('cfohelper_user', JSON.stringify(newUser));
    return newUser;
  }

  static logout(): void {
    localStorage.removeItem('cfohelper_user');
  }

  static getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    const userStr = localStorage.getItem('cfohelper_user');
    if (!userStr) return null;

    try {
      const user = JSON.parse(userStr);
      return {
        ...user,
        createdAt: new Date(user.createdAt),
      };
    } catch {
      return null;
    }
  }

  static isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
}