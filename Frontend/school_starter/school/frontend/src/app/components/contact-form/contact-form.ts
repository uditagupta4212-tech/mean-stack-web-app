import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss'
})
export class ContactFormComponent{
  contactForm: FormGroup;
    
  constructor(private api: Api,
    private fb: FormBuilder,
  ) { 
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  onSubmit(){
    this.api.submitForm(this.contactForm.value).subscribe({
        next: (res: any) => {
          if( res && res.status === 'Y' ) {
           alert(res.message);
           this.contactForm.reset();
        }
      },error: (err: any) => {
        console.error(err);
      }
      });
  }
  
    getTeachers(): void {
      
    } 

}
