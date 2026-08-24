import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notices',
  imports: [CommonModule],
  templateUrl: './notices.html',
  styleUrl: './notices.scss'
})
export class Notices {
  notices: any = [];
  selectedNotice: any = {
    category: "",
    date: "",
    description: "",
    title: "",
  }
  constructor(private apiServices: Api){}
  ngOnInit(): void {
    this.getNotices();
  }

  getNotices(): void {
    this.apiServices.getNotices().subscribe({
      next: (res: any) => {
        if( res && res.status === 'Y' ) {
          this.notices = res.data;

      }
    }, error: (err: any) => {
      console.error(err);
    }
    });
  }

  showNotice(notice: any){
    this.selectedNotice = notice;

  }
}

