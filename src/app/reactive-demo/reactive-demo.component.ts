import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-demo',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-demo.component.html',
  styleUrl: './reactive-demo.component.css'
})
export class ReactiveDemoComponent {

  myForm = new FormGroup({
    // Original fields
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email:    new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    role:     new FormControl('', [Validators.required]),

    // ⭐ New fields
    gender:   new FormControl('', [Validators.required]),
    status:   new FormControl('', [Validators.required]),
    comments: new FormControl('')
  });

  onSubmit() {
    if (this.myForm.valid) {
      console.log('Form Submitted!', this.myForm.value);
      alert('Reactive Form submitted successfully!');
    }
  }

  // Helper to easily access controls in the template
  get f() {
    return this.myForm.controls;
  }
}
