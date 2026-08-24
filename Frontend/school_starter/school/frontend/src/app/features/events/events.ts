import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  imports: [CommonModule],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events implements OnInit {

events: any = [];
selectedEvent: any = {
  title: '',
  date: '',
  location: '',
  description: '',
  shortDescription: ''
}
  
constructor(private api: Api) { }

 ngOnInit(): void {
  window.scrollTo(0, 0);
  this.getEvents();
 }

  getEvents(): void {
    this.api.getEvents().subscribe({
      next: (res: any) => {
        if( res && res.status === 'Y' ) {
          this.events = res.data;
      }
    },error: (err: any) => {
      console.error(err);
    }
    });
  }

  showEvents(event: any){
    this.selectedEvent = event;
  }
}
