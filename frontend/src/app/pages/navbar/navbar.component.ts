import { Component } from '@angular/core';
import { AuthService } from '../shared/shared/services/auth.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  isLoggin: any;
  activeUser: any;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    this.isLoggin = this.authService.isLoggedIn();
    if (this.isLoggin) {
      this.activeUser = this.authService.getUserInformation();
    }
  }
  ngOnInit() {
    this.activeUser = this.authService.getUserInformation();
    console.log('Contenu complet de activeUser :', this.activeUser); // <--- Ajoutez ceci
    console.log('LE RÔLE ACTUEL EST :', this.activeUser?.role);
  }
  logout() {
    this.authService.logout(); // Supprime le token/session
    this.router.navigate(['/signin']).then(() => {
      // Optionnel : un petit message de succès ou un reset d'état local
      console.log('Déconnecté avec succès');
    });
  }
}
