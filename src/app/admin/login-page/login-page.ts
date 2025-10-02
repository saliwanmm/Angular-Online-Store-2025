import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { UserService } from '../user-service';
import { AuthService } from '../auth-service';


@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss'
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup;
  submitted = false;

  constructor(
    private userService: UserService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.userService.getCurrentUser();

    this.loginForm = new FormGroup({
      email: new FormControl(user.email, [Validators.required, Validators.email]),
      password: new FormControl(user.password, [Validators.required, Validators.minLength(6)]),
    })
  }

  // loginForm = new FormGroup({
  //   email: new FormControl('', [Validators.required, Validators.email]),
  //   password: new FormControl('', [Validators.required, Validators.minLength(6)])
  // });

  onSubmit() {
    if (this.loginForm.valid) {
      this.submitted = true;

      const user = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password,
        returnSecureToken: true,
      }

      this.authService.login(user).subscribe( res => {
        console.log(res)
        this.loginForm.reset()
        this.router.navigate(["admin/","dashboard"])
        this.submitted = false
      }, () => {
        this.submitted = false
      })
    } else {
      console.log('Form is invalid');
    }
  }
}
