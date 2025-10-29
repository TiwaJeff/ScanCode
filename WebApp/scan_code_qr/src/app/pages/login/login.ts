import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Authentification } from '../../core/services/authentification';



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'], 
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  currentYear = new Date().getFullYear();

  constructor(private fb: FormBuilder, private auth: Authentification, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  get form() {
    return this.loginForm.controls;
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;
    /*this.auth.login({email, password}).subscribe({
      next: () => this.router.navigate(['/admin']),
      error: () => (this.errorMessage = 'Email ou mot de passe incorrect'),
    });*/
  }
}
