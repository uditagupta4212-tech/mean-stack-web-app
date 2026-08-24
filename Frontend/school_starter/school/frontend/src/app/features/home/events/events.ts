import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../../../services/api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-events',
  imports: [CommonModule, RouterModule],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events implements OnInit {
events: any = [];

  constructor(private api: Api) { }

  ngOnInit(): void {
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

}
