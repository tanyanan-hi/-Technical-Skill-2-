import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  user: { username?: string } | null = null;

  constructor(private auth: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.auth.getUserFromToken();
    this.auth.getMe().subscribe({
    next: (res) => console.log('ME:', res),
    error: (err) => console.error('ME error', err)
  });
  }
  
  logout() {
    this.auth.logout();          // 1. ลบ JWT
    this.router.navigate(['/login']); // 2. redirect
  }
}
