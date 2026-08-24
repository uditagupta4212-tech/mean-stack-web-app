import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-dashboard',
  imports: [CommonModule],
  templateUrl: './contact-dashboard.html',
  styleUrl: './contact-dashboard.scss'
})
export class ContactDashboard {
  contacts: any = [];
  selectedContact: any = {
    email: '',
    name: '',
    subject: '',
    message: '',
    phone: null
  }
    
  constructor(private api: Api) { }
  
   ngOnInit(): void {
    window.scrollTo(0, 0);
    this.onLoad();
   }
  
    onLoad(): void {
      this.api.getContacts().subscribe({
        next: (res: any) => {
          if( res && res.status === 'Y' ) {
            this.contacts = res.data;
        }
      },error: (err: any) => {
        console.error(err);
      }
      });
    }
  
    viewContact(contact: any){
      this.selectedContact = contact;
    }

    deleteContact(contact: any){
      this.api.deleteContact(contact._id).subscribe({
        next: (response: any) => {
          if(response && response['status'] === 'Y'){
            alert(response.message);
            this.onLoad();
          }
        }
      })
    }
}
