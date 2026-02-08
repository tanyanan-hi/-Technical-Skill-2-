import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  registerForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
    this.registerForm = this.fb.group(
      {
        username: ['', Validators.required],
        password: ['', Validators.required],
        confirmPassword: ['', Validators.required]
      },
      { validators: this.passwordMatchValidator }
    );
  }

  //validate password = confirmPassword
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return password === confirm ? null : { notMatch: true };
  }

  onSubmit() {
    if (this.registerForm.invalid || this.loading) return;

    this.loading = true;
    this.errorMessage = '';

    const { username, password } = this.registerForm.value;

    this.auth.register({ username, password }).subscribe({
      next: () => {
        alert('สมัครสมาชิกสำเร็จ');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        //backend ส่ง "Username already exists"
        this.errorMessage =
          typeof err.error === 'string'
            ? err.error
            : 'สมัครสมาชิกไม่สำเร็จ';

        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
