import { Component, signal, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PasswordField } from '../../shared/components/password-field/password-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { User, UserLoginPayload } from '../../services/user';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { Auth } from '../../services/auth';

@Component({
  imports: [MatCardModule, MatButtonModule,
    MatFormFieldModule, MatInputModule,
    MatSelectModule, PasswordField,
    ReactiveFormsModule, MatProgressSpinnerModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
  encapsulation: ViewEncapsulation.None
})
export class Login {
  form: FormGroup<{ email: FormControl<string>, senha: FormControl<string> }>
  isLoading = signal(false);

  constructor(
    private formBuilder: FormBuilder,
    private userService: User,
    private router: Router,
    private auth: Auth,
  ) {
    this.form = this.formBuilder.group({
      email: this.formBuilder.control('', { validators: [Validators.required, Validators.email], nonNullable: true }),
      senha: this.formBuilder.control('', { validators: [Validators.required, Validators.minLength(6)], nonNullable: true }),
    })
  }

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/tasks'])
    }
  }

  get passwordControl(): FormControl {
    return this.form.get('senha') as FormControl
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }

    const formData = this.form.value as UserLoginPayload

    this.isLoading.set(true)

    this.userService.login(formData)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          this.auth.saveToken(response)
          this.userService.getUserByEmail(response).subscribe({
            next: (user) => {
              this.auth.saveUser(user)
            }
          })
          this.router.navigate(['/tasks'])
        },
        error: (error) => {
          console.error('Erro ao entrar', error);
        }
      })
  }
}
