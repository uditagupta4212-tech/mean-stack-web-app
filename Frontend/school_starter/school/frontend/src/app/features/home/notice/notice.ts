import { Component, OnInit } from '@angular/core';
import { Api } from '../../../services/api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notice',
  imports: [RouterModule],
  templateUrl: './notice.html',
  styleUrl: './notice.scss'
})
export class Notice implements OnInit {
  notices = '';

  constructor(private api: Api) { }

  ngOnInit(): void {
    this.getNotices();
  }

  getNotices(): void {
    this.api.getNotices().subscribe({
      next: (res: any) => {
        if( res && res.status === 'Y' ) {
          let noticeArray: any = [];
          res.data.map((obj:any) => {
            noticeArray.push(obj.title);
          })
          this.notices = noticeArray.join(', ');
      }
    }, error: (err: any) => {
      console.error(err);
    }
    });
  }

}
