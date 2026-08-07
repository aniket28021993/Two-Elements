import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({ selector: 'app-login', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './login.component.html' })
export class LoginComponent {
  private readonly api = inject(ApiService); private readonly router = inject(Router);
  email = ''; password = ''; message = '';
  submit(): void { this.api.login(this.email, this.password).subscribe({ next: () => void this.router.navigateByUrl('/'), error: () => this.message = 'Use a valid email and password to continue.' }); }
}
