import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss'
})
export class AdminLayout implements OnInit {

  constructor(
    public authService: AuthService,
    private router: Router, 
  ) {}

  ngOnInit(): void {
    
  }

  logout($event: Event) {
    $event?.preventDefault()
    this.authService.logout()
    this.router.navigate(["/admin", "login"])
  }
}
