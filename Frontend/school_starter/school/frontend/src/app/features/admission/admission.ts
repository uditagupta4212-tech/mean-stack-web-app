import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-admission',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admission.html',
  styleUrl: './admission.scss'
})
export class Admission {

  admissionForm: FormGroup;

  constructor(
    private fb: FormBuilder,
  ) {
    this.admissionForm = this.fb.group({
      studentDetails: this.fb.group({
        studentName: ['', Validators.required],
        dob: ['', Validators.required],
        gender: ['', Validators.required],
        age: ['', Validators.required, Validators.min(3), Validators.max(18)],
        bloodGroup: [''],
        religion: ['', Validators.required],
        casteCategory: ['', Validators.required],
        nationality: ['', Validators.required],
        motherTongue: ['', Validators.required],
        aadhaarNumber: ['', Validators.required]
      }),
      admissionDetails: this.fb.group({
        admissionClass: ['', Validators.required],
        academicYear: ['', Validators.required],
        previousSchool: [''],
        reasonLeaving: ['']
      }),
      father: this.fb.group({
        name: ['', Validators.required],
        qualification: ['', Validators.required],
        occupation: ['', Validators.required],
        office: [''],
        contact: ['', Validators.required],
        email: [''],
        aadhar: ['', Validators.required]
      }),
      mother: this.fb.group({
        name: ['', Validators.required],
        qualification: ['', Validators.required],
        occupation: ['', Validators.required],
        office: [''],
        contact: ['', Validators.required],
        email: [''],
        aadhar: ['', Validators.required]
      }),
      guardian: this.fb.group({
        name: [''],
        relation: [''],
        contact: [''],
        address: ['']
      }),
      address: this.fb.group({
        presentAddress: ['', Validators.required],
        permanentAddress: ['', Validators.required],
        emergencyContact: ['', Validators.required],
        altContact: ['', Validators.required]
      }),
      document: this.fb.group({
        studentPhoto: [null, Validators.required]
      }),
      declaration: this.fb.group({
        agree: [false, Validators.requiredTrue],
        declarationDate: ['', Validators.required]
      })
    })
  }

  copyAddress(event: Event){
    const isChecked = (event.target as HTMLInputElement).checked;
    const present = this.admissionForm.get('address.presentAddress');
    const permanent = this.admissionForm.get('address.permanentAddress');
    if(isChecked && present && permanent){
      permanent.setValue(present.value);
      permanent.disable();
    }else{
      permanent?.enable();
    }
  }


  genratePDF(){
    const content = document.getElementById('pdf')
    if(content){
      content.style.display = 'block';
      html2canvas(content).then((canvas) => {
        const imgDta = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgprops = pdf.getImageProperties(imgDta);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgprops.height * pdfWidth)/imgprops.width;

        pdf.addImage(imgDta, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('admission-form.pdf');
      })
      content.style.display = 'none'
    }
  }

  onImageSelect(event: Event){
    const file = (event.target as HTMLInputElement).files?.[0];
    const photoControl = this.admissionForm.get('document.studentPhoto');
    if(file){
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        photoControl?.setValue(result);
      };
      reader.readAsDataURL(file);
    } else {
      photoControl?.setValue(null);
    }
  }
}
