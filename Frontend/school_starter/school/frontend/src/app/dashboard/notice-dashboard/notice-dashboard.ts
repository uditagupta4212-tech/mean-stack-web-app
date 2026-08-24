import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notice-dashboard',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './notice-dashboard.html',
  styleUrl: './notice-dashboard.scss'
})
export class NoticeDashboard {
  notices: any = [];
  noticeGroup: any = null;
  isEdit: boolean = false;
  id: any = '';

  constructor(private api: Api, private fb: FormBuilder) {
    this.noticeGroup = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required]
    })
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.onLoad();
  }

  onLoad(): void {
    console.log(this.noticeGroup.value);
    this.api.getNotices().subscribe({
      next: (res: any) => {
        if (res && res.status === 'Y') {
          this.notices = res.data;
        }
      }, error: (err: any) => {
        console.error(err);
      }
    });
  }

  onSubmit() {
    if (this.isEdit) {
      this.api.updateNotices(this.id, this.noticeGroup.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.noticeGroup.reset();
          }
        }
      })
    } else {
      this.api.addNotices(this.noticeGroup.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.noticeGroup.reset();
          }
        }
      })
    }
  }

  edit(notice: any) {
    this.isEdit = true;
    this.noticeGroup.patchValue({
      date: this.formatDateForInput(notice.date),
      title: notice.title,
      description: notice.description,
      category: notice.category 
    });
    this.id = notice._id;
  }

  formatDateForInput(date: any) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  deleteNotices(notice: any) {
    this.api.deleteNotices(notice._id).subscribe({
      next: (response: any) => {
        if (response && response['status'] === 'Y') {
          alert(response.message);
          this.onLoad();
        }
      }
    })
  }

}
