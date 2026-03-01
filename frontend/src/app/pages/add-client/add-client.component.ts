import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { PackService } from '../../services/pack/pack.service';
import { ClientService } from '../../services/client/client.service';

@Component({
  selector: 'app-add-client',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './add-client.component.html',
  styleUrl: './add-client.component.scss',
})
export class AddClientComponent implements OnInit {
  client: any = {
    name: '',
    packId: '',
    taxId: '',
    phoneNumber: '',
    emailadress: '',
    adress: '',
    manager: '',
  };

  packs: any[] = [];
  open: boolean | undefined;

  constructor(
    private clientService: ClientService,
    private packService: PackService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadPacks();
  }

  loadPacks() {
    this.packService.getPack().subscribe({
      next: (res: any) => {
        this.packs = res.data || res; // s'assure que packs est rempli
        this.open = true;
      },
      error: (err) => console.error('Error loading packs', err),
    });
  }

  addClient() {
    this.http.post('http://localhost:3000/client/add', this.client).subscribe({
      next: () => {
        alert('Client ajouté avec succès');
        this.router.navigate(['/client']);
      },
      error: (err) => console.error('Erreur ajout client', err),
    });
  }

  cancel() {
    this.router.navigate(['/client']);
  }
}
