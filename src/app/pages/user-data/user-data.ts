import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { User, UserRegisterResponse } from '../../services/user';

@Component({
  imports: [MatButtonModule, MatCardModule, MatInputModule, MatFormFieldModule, ReactiveFormsModule],
  selector: 'app-user-data',
  styleUrl: './user-data.scss',
  templateUrl: './user-data.html',
})
export class UserData {

  private formBuilder = inject(FormBuilder)
  private userService = inject(User)

  user = this.userService.getUser()
  form = this.formBuilder.group({
    nome: [{ value: this.user?.nome || '', disabled: true }],
    email: [{ value: this.user?.email || '', disabled: true }]
  })

    //OU

    // form!: FormGroup
    // user: UserRegisterResponse | null

    // constructor(
    //   private formBuilder: FormBuilder,
    //   private userService: User
    // ) {
    //   this.user = this.userService.getUser()
    //   this.form = this.formBuilder.group({
    //     nome: [{value: this.user?.nome || '', disabled: true}],
    //     email: [{value: this.user?.email || '', disabled: true}]
    //   })
    // }

  }
