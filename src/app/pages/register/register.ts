import { Component, signal, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PasswordField } from '../../shared/components/password-field/password-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { User } from '../../services/user';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { Auth } from '../../services/auth';

@Component({
  imports: [MatCardModule, MatButtonModule, 
    MatFormFieldModule, MatInputModule, 
    MatSelectModule, PasswordField, 
    ReactiveFormsModule, MatProgressSpinnerModule
  ],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
  encapsulation: ViewEncapsulation.None
})
export class Register {
  form: FormGroup
  isLoading = signal(false);

  constructor(private formBuilder: FormBuilder, 
    private userService: User,
    private router: Router,
    private auth: Auth,
  ) {
    this.form = this.formBuilder.group({
      nome: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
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

  get fullNameErros(): string | null {
    const control = this.form.get('nome')
    if (control?.hasError('required')) return 'O nome completo é obrigatório'
    if (control?.hasError('minlength')) return 'Digite pelo menos 10 caracteres'
    return null
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }

    const formData = this.form.value

    this.isLoading.set(true)

    this.userService.register(formData)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          this.router.navigate(['/login'])
        },
        error: (error) => {
          console.error('Erro ao registrar usuário', error);
        }
      })
  }
}
