
import { User } from "../types";

const USERS_KEY = 'big_bucks_users';
const SESSION_KEY = 'big_bucks_current_user';

export class AuthService {
  /**
   * Get all registered users from "database"
   */
  private getUsers(): any[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Create a new user account
   */
  public register(name: string, email: string, password: string): User {
    const users = this.getUsers();
    
    if (users.find(u => u.email === email)) {
      throw new Error("Email already exists");
    }

    const newUser: User & { password?: string } = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password, // In a real app, this would be hashed
      balance: 500, // Welcome bonus
      totalEarned: 500,
      rank: 'Bronze'
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Auto login
    this.login(email, password);
    return newUser;
  }

  /**
   * Log into an existing account
   */
  public login(email: string, password: string): User {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...userSession } = user;
    localStorage.setItem(SESSION_KEY, JSON.stringify(userSession));
    return userSession as User;
  }

  /**
   * Get current session
   */
  public getCurrentUser(): User | null {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }

  /**
   * Log out
   */
  public logout(): void {
    localStorage.removeItem(SESSION_KEY);
  }
}

export const auth = new AuthService();
