import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PasswordField } from '../../shared/components/password-field/password-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  imports: [MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, PasswordField, ReactiveFormsModule],
  selector: 'app-cadastro',
  styleUrl: './cadastro.scss',
  templateUrl: './cadastro.html',
  encapsulation: ViewEncapsulation.None
})
export class Cadastro {
  form: FormGroup

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  get passwordControl(): FormControl {
    return this.form.get('password') as FormControl
  }

  get fullNameErros(): string | null {
    const control = this.form.get('fullName')
    if (control?.hasError('required')) return 'O nome completo é obrigatório'
    if (control?.hasError('minlength')) return 'Digite pelo menos 10 caracteres'
    return null
  }

  submit() {
    if(this.form.invalid){
      this.form.markAllAsTouched()
      return
    }

    console.log('Formulário submetido ', this.form.value)
  }
}
