import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';

import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RequestsService } from '../../../shared/shared/services/requests.service';
import { AuthService } from '../../../shared/shared/services/auth.service';

@Component({
  selector: 'app-singin',
  standalone: true, // ✅ obligatoire
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  templateUrl: './singin.component.html',
  styleUrl: './singin.component.css',
})
export class SinginComponent implements OnInit {
  apiUrl: string = 'http://localhost:3000/';

  open = true;
  authForm: FormGroup;
  filename: string = '';
  filesize: number = 0;
  tailleInvalid: boolean = false;
  show: boolean = false;
  message: any;
  showError: boolean = false;
  data: any;
  number: any;
  disabled: boolean = false;
  errorMsg: any;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,

    private requestService: RequestsService,
  ) {
    this.authForm = this.formBuilder.group({
      email: [''],
      password: [''],
    });
  }
  ngOnInit(): void {}
  onSubmit() {
    this.open = false;

    this.requestService.post('auth/signin', this.authForm.value).subscribe(
      (res: any) => {
        this.authService.signin(res.access_token);
        this.router.navigateByUrl('/pack');
        this.open = true;
      },
      (error) => {
        if (error.error) {
          this.errorMsg = error.error.message;
        } else {
          this.errorMsg = 'Quelque chose ne va pas, réessayez !';
        }
        setTimeout(() => {
          this.errorMsg = null;
        }, 5000);
        this.open = true;
      },
    );
    this.open = false;
  }

  goToSignup() {
    this.router.navigate(['/auth/singup']);
  }
}
