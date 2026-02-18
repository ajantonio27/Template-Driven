import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-demo.component.html',
  styleUrl: './template-demo.component.css'
})
export class TemplateDemoComponent {

  // Original fields
  username: string = '';
  email: string = '';
  password: string = '';
  role: string = '';
  gender: string = '';
  status: string = '';
  comments: string = '';

  // ⭐ 3 NEW fields
  birthdate: string = '';
  phone: string = '';
  department: string = '';

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Submitted!', form.value);
      alert('Form submitted successfully!');
    }
  }
}
