import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AutenticationService } from '../../servicios/autentication.service';


@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent implements OnInit {
  
  isMenuOpen = false;

  constructor(
    public authServicio: AutenticationService,
    private router: Router
  ) {}

  ngOnInit(): void {
  
    this.authServicio.currentUser$.subscribe(user => {
     
      this.isMenuOpen = false;
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  logout(): void {
    this.authServicio.logout();
    this.closeMenu();
    this.router.navigate(['/home']);
  }
}