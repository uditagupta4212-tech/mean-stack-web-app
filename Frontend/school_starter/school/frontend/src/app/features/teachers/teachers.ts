import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-teachers',
  imports: [],
  templateUrl: './teachers.html',
  styleUrl: './teachers.scss'
})
export class Teachers {
teachers: any = [];
  
constructor(public api: Api) { }

 ngOnInit(): void {
  this.getTeachers();
 }

  getTeachers(): void {
    this.api.getTeacher().subscribe({
      next: (res: any) => {
        if( res && res.status === 'Y' ) {
          this.teachers = res.data;
          console.log(this.teachers)
      }
    },error: (err: any) => {
      console.error(err);
    }
    });
  }

}
