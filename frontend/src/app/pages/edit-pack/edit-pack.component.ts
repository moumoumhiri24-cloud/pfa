import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { PackService } from '../../services/pack/pack.service';

@Component({
  selector: 'app-edit-pack',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-pack.component.html',
  styleUrls: ['./edit-pack.component.scss'],
})
export class EditPackComponent implements OnInit {
packForm = new FormGroup({
  name: new FormControl('', Validators.required),
  price: new FormControl(1, [Validators.required, Validators.min(1)]),
  monthPrice: new FormControl(1, [Validators.required, Validators.min(1)]),
  description: new FormControl('', Validators.required),
});


  id: string = '';

  constructor(
    private route: ActivatedRoute,
    private packService: PackService,
    private router: Router,
  ) {}

  ngOnInit() {
    // Récupérer l'id depuis l'URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = id;

      // Récupérer le pack existant
      this.packService.getPackById(id).subscribe({
        next: (res: any) => {
          console.log('Pack fetched:', res);
          // Pré-remplir le formulaire
          this.packForm.patchValue({
            name: res.name,
            price: res.price,
            monthPrice: res.monthPrice,
            description: res.description,
          });
        },
        error: (err) => console.error('Error fetching pack:', err),
      });
    }
  }

  updatePack() {
    if (this.packForm.invalid) {
      alert('Veuillez remplir tous les champs du pack !');
      return;
    }

    const payload = this.packForm.value;

    this.packService.updatePackById(this.id, payload).subscribe({
      next: (res) => {
        console.log('Pack updated successfully:', res);
        this.router.navigate(['/pack']); // Retour à la liste des packs
      },
      error: (err) => {
        console.error('Error updating pack:', err);
        alert('Erreur lors de la mise à jour du pack !');
      },
    });
  }

  goToPacks() {
    this.router.navigate(['/pack']);
  }
}
