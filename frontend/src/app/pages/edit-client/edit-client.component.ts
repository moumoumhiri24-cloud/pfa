import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client/client.service';
import { PackService } from '../../services/pack/pack.service';

@Component({
  selector: 'app-edit-client',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './edit-client.component.html',
  styleUrls: ['./edit-client.component.scss'],
})
export class EditClientComponent implements OnInit {
  clientForm = new FormGroup({
    name: new FormControl('', Validators.required),
    packId: new FormControl('', Validators.required),
    taxId: new FormControl(''),
    phoneNumber: new FormControl(''),
    emailadress: new FormControl(''),
    adress: new FormControl(''),
    manager: new FormControl(''),
  });

  id: string = '';
  packs: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private clientService: ClientService,
    private packService: PackService,
    private router: Router,
  ) {}

  ngOnInit() {
    // Charger tous les packs pour le select
    this.packService.getPack().subscribe({
      next: (res: any) => {
        this.packs = res.data || res;
      },
      error: (err) => console.error('Error loading packs', err),
    });

    // Récupérer l'id depuis l'URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = id;

      // Récupérer le client existant
      this.clientService.getClientById(id).subscribe({
        next: (res: any) => {
          console.log('Client fetched:', res);
          // Pré-remplir le formulaire
          this.clientForm.patchValue({
            name: res.data?.name || res.name,
            packId: res.data?.packId || res.packId || res.pack?.id,
            taxId: res.data?.taxId || res.taxId,
            phoneNumber: res.data?.phoneNumber || res.phoneNumber,
            emailadress: res.data?.emailadress || res.emailadress,
            adress: res.data?.adress || res.adress,
            manager: res.data?.manager || res.manager,
          });
        },
        error: (err) => console.error('Error fetching client:', err),
      });
    }
  }

  updateClient() {
    if (this.clientForm.invalid) {
      alert('Veuillez remplir tous les champs obligatoires !');
      return;
    }

    const payload = this.clientForm.value;

    this.clientService.updateClient(this.id, payload).subscribe({
      next: (res) => {
        console.log('Client updated successfully:', res);
        this.router.navigate(['/client']); // Retour à la liste des clients
      },
      error: (err) => {
        console.error('Error updating client:', err);
        alert('Erreur lors de la mise à jour du client !');
      },
    });
  }

  goToClients() {
    this.router.navigate(['/client']);
  }
}
