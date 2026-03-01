import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { PackService } from '../../services/pack/pack.service';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-pack',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,HttpClientModule,NavbarComponent],
  templateUrl: './pack.component.html',
  styleUrl: './pack.component.scss',
})
export class PackComponent implements OnInit {
  open = false;
  packs: any = [];

  constructor(private packService: PackService) {}

  ngOnInit(): void {
    this.getPacks();
  }

  getPacks() {
    this.packService.getPack().subscribe({
      next: (response: any) => {
        this.packs = response;
        this.open = true;
      },
      error: (error: any) => {
        console.error('Error fetching packs:', error);
      },
    });
  }

  delete(id: string) {
    this.packService.deletePackById(id).subscribe({
      next: (response: any) => {
        console.log('Pack deleted successfully:', response);
        this.getPacks();
      },
      error: (error: any) => {
        console.error('Error deleting pack:', error);
      },
    });
  }
}
