import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../shared/shared/services/auth.service';
import { RequestsService } from '../../../shared/shared/services/requests.service';

@Component({
  selector: 'app-singup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './singup.component.html',
  styleUrl: './singup.component.css',
})
export class SingupComponent {
  open = true;

  authForm: FormGroup;
  filename: string = '';
  filesize: number = 0;
  tailleInvalid: boolean = false;
  error: any;
  show: boolean = false;
  showError: boolean = false;
  message: any;
  name: any;
  disabled: boolean = false;
  errorMsg: any;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private requestService: RequestsService,
    private router: Router,
  ) {
    this.authForm = this.formBuilder.group(
      {
        name: ['', Validators.required], 
        email: ['', [Validators.required, Validators.email]],
        role: ['', Validators.required],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      {
        validator: this.passwordMatchValidator,
      },
    );
  }

  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  ngOnInit(): void {
    this.show = false;
  }

  onSubmit() {
    this.open = false;

    const { confirmPassword, ...data } = this.authForm.value;

    this.requestService.post('auth/signup', data).subscribe(
      (res: any) => {
        // If signup returns token
        this.authService.signin(res.access_token);
        this.router.navigateByUrl('/signin');
        this.open = true;
      },
      (error) => {
        this.errorMsg =
          error.error?.message || 'Quelque chose ne va pas, réessayez !';
        setTimeout(() => (this.errorMsg = null), 5000);
        this.open = true;
      },
    );
  }

  onClose() {
    this.show = false;
    this.showError = false;
  }
}
