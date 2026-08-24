import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../services/api';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-teachers-dashboard',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './teachers-dashboard.html',
  styleUrl: './teachers-dashboard.scss'
})
export class TeachersDashboard {
  teachers: any = [];
  teacherGroup: any = null;
  isEdit: boolean = false;
  id: any = '';

  constructor(public api: Api, private fb: FormBuilder, private sanitizer: DomSanitizer,) {
    this.teacherGroup = this.fb.group({
      name: ['', Validators.required],
      subject: ['', Validators.required],
      designation: ['', Validators.required],
      bio: ['', Validators.required],
      image: ['', Validators.required],
    })
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.onLoad();
  }

  onLoad(): void {
    this.api.getTeacher().subscribe({
      next: (res: any) => {
        if (res && res.status === 'Y') {
          this.teachers = res.data;
        }
      }, error: (err: any) => {
        console.error(err);
      }
    });
  }

  onSubmit() {
    if (this.isEdit) {
      this.api.updateTeachers(this.id, this.teacherGroup.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.teacherGroup.reset();
          }
        }
      })
    } else {
      this.api.addTeachers(this.teacherGroup.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === 'Y') {
            alert(response.message);
            this.onLoad();
            this.teacherGroup.reset();
          }
        }
      })
    }
  }

  edit(teacher: any) {
    this.isEdit = true;
    this.teacherGroup.patchValue({
      name: teacher.name,
      subject: teacher.subject,
      designation: teacher.designation,
      image: teacher.image,
      bio: teacher.bio 
    });
    this.id = teacher._id;
  }


  deleteTeacher(teacher: any) {
    this.api.deleteTeachers(teacher._id).subscribe({
      next: (response: any) => {
        if (response && response['status'] === 'Y') {
          alert(response.message);
          this.onLoad();
        }
      }
    })
  }
}
