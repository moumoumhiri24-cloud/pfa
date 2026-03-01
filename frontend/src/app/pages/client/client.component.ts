import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ClientService } from '../../services/client/client.service';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HttpClientModule,NavbarComponent],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss',
})
export class ClientComponent implements OnInit {
  open = false;
  clients: any[] = [];

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.getClients();
  }

  getClients() {
    this.clientService.getClients().subscribe({
      next: (response: any) => {
        this.clients = response;
        this.open = true;
      },
      error: (error: any) => {
        console.error('Error fetching clients:', error);
      },
    });
  }

  delete(id: string) {
    this.clientService.deleteClientById(id).subscribe({
      next: (response: any) => {
        console.log('Client deleted successfully:', response);
        this.getClients();
      },
      error: (error: any) => {
        console.error('Error deleting client:', error);
      },
    });
  }
}
