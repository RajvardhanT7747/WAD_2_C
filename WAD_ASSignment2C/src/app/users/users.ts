import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../auth';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersComponent implements OnInit {
  usersList: User[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.usersList = this.authService.getAllUsers();
  }
}
