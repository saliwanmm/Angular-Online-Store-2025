import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private user = {email: "john@gmail.com", password: "11111111"};

  getCurrentUser() {
    return this.user;
  }

  updateUser(newData: any) {
    this.user = { ...this.user, ...newData };
    console.log("User updated:", this.user);
  }
}
