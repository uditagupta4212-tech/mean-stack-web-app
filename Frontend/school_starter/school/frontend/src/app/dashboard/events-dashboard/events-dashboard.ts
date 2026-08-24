import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events-dashboard',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './events-dashboard.html',
  styleUrl: './events-dashboard.scss'
})
export class EventsDashboard {
  events: any = [];
  eventGroup: any = null;
  isEdit: boolean = false;
  id: any = '';

  constructor(private api: Api, private fb: FormBuilder) {
    this.eventGroup = this.fb.group({
      title: ['', Validators.required],
      shortDescription: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required]
    })
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.onLoad();
  }

  onLoad(): void {
    console.log(this.eventGroup.value);
    this.api.getEvents().subscribe({
      next: (res: any) => {
        if (res && res.status === 'Y') {
          this.events = res.data;
        }
      }, error: (err: any) => {
        console.error(err);
      }
    });
  }

  onSubmit() {
    const { date, time, ...rest } = this.eventGroup.value;

    // date = "2025-11-15", time = "09:00"
    const combinedDateTime = new Date(`${date}T${time}:00`);
    const payload = {
      ...rest,
      date: combinedDateTime.toISOString() // "2025-11-15T03:30:00.000Z" (UTC me convert ho jayega)
    };
    if (this.isEdit) {
      this.api.updateEvents(this.id, payload).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.eventGroup.reset();
          }
        }
      })
    } else {
      this.api.addEvents(payload).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.eventGroup.reset();
          }
        }
      })
    }
  }

  edit(event: any) {
    this.isEdit = true;
    this.eventGroup.patchValue({
      date: this.formatDateForInput(event.date),
      time: this.formatTimeForInput(event.date),
      title: event.title,
      shortDescription: event.shortDescription,
      description: event.description,
      location: event.location 
    });
    this.id = event._id;
  }

  formatDateForInput(date: any) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  formatTimeForInput(dateStr: string): string {
    const d = new Date(dateStr);
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`; // "09:00"
  }

  deleteEvents(event: any) {
    this.api.deleteevents(event._id).subscribe({
      next: (response: any) => {
        if (response && response['status'] === 'Y') {
          alert(response.message);
          this.onLoad();
        }
      }
    })
  }
}
