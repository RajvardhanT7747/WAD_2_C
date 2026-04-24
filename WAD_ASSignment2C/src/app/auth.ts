import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface User {
  name: string;
  email: string;
  password?: string;
  mobile: string;
  dob: string;
  address: string;
  city: string;
  gender: string;
  hobbies: string[];
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private users: User[] = [];
  private currentUser: User | null = null;
  public currentUserSubject = new Subject<User | null>();

  constructor() {
    this.users = [
      {
        name: 'Rajvardhan Tipugade',
        email: 'raj@example.com',
        mobile: '9876543210',
        dob: '2000-01-01',
        address: '123 Main St',
        city: 'Pune',
        gender: 'Male',
        hobbies: ['Coding', 'Music'],
        password: 'password123'
      },
      {
        name: 'Alice Wilson',
        email: 'alice@example.com',
        mobile: '9888877777',
        dob: '1998-05-15',
        address: '456 Garden Route',
        city: 'Mumbai',
        gender: 'Female',
        hobbies: ['Design', 'Reading'],
        password: 'password123'
      }
    ];
  }


  register(user: User): boolean {
    if (this.users.some((u) => u.email === user.email)) {
      return false; // User already exists
    }
    this.users.push(user);
    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.users.find((u) => u.email === email && u.password === password);
    if (user) {
      this.currentUser = { ...user };
      delete this.currentUser.password; // Exclude password from current user session
      this.currentUserSubject.next(this.currentUser);
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getAllUsers(): User[] {
    return [...this.users];
  }
}

