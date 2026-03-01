import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { PackService } from '../../services/pack/pack.service';

@Component({
  selector: 'app-add-pack',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './add-pack.component.html',
  styleUrl: './add-pack.component.scss',
})
export class AddPackComponent {
  pack = {
    name: '',
    price: 0,
    monthPrice: 0,
    description: '',
  };

  constructor(
    private packService: PackService,
    private router: Router,
  ) {}
  addPack(form: NgForm) {
    if (form.invalid) {
      return; // 🛑 stop si formulaire invalide
    }
    this.packService.createPack(this.pack).subscribe({
      next: () => {
        this.router.navigate(['/pack']);
      },
      error: (err: any) => {
        console.error(err);
      },
    });
  }
}
