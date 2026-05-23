import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  formData = {
    email: '',
    password: ''
  };

  emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  passwordRegex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


  constructor(private router: Router) { }

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form submitted', this.formData);
      this.router.navigate(['/home']);
    } else {
      console.log('Form is not valid');
    }
  }
}

