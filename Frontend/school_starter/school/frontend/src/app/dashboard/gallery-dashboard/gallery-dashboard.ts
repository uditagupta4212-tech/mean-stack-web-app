import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gallery-dashboard.html',
  styleUrl: './gallery-dashboard.scss'
})
export class GalleryDashboard {
   galleries: any = [];

    selectedGallery: any = null;
    id: any = '';
    isEdit: boolean = false;
      
    constructor(private api: Api, private sanitizer: DomSanitizer, private fb: FormBuilder) {
      this.selectedGallery = this.fb.group({
        title: ['', Validators.required],
        date: ['', Validators.required],
        imageUrl: ['', Validators.required],
      
      })
    }
    
     ngOnInit(): void {
      window.scrollTo(0, 0);
      this.onLoad();
     }

     sanitizeUrl(url: string){
  return this.sanitizer.bypassSecurityTrustResourceUrl(url);
 }
    
      onLoad(): void {
        this.api.getGallaries().subscribe({
          next: (res: any) => {
            if( res && res.status === 'Y' ) {
              res.data.map((obj: any) => {
                  const imageValue = obj?.imageUrl ?? obj?.imagesUrl ?? '';
                  obj.images = Array.isArray(imageValue)
                    ? imageValue
                    : typeof imageValue === 'string'
                      ? imageValue.split(',').map((item: string) => item.trim()).filter(Boolean)
                      : [];
              })
              this.galleries = res.data;
          }
        },error: (err: any) => {
          console.error(err);
        }
        });
      }
  
      onSubmit(){
        console.log(this.selectedGallery.value);
        if(this.isEdit){
          this.api.updateGallaries(this.id, this.selectedGallery.value).subscribe({
            next: (response: any) => {
              if(response && response['status'] === 'Y'){
              alert(response.message);
              this.onLoad();
              this.selectedGallery.reset();
            }
          }
          });
        }else{
        this.api.addGallaries(this.selectedGallery.value).subscribe({
          next: (response: any) => {
            if(response && response['status'] === 'Y'){
              alert(response.message);
              this.onLoad();
              this.selectedGallery.reset();
            }
          }
        })
      }
      }

      edit(gallery: any){
        this.isEdit = true;
        this.selectedGallery.patchValue({
            date: this.formatDateForInput(gallery.date),
            imageUrl: gallery.imageUrl,
            title: gallery.title
        });
        this.id = gallery._id;
      }

      formatDateForInput(date:any){
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth()+1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      }

      deleteGallery(gallery: any){
          this.api.DeleteGallaries(gallery._id).subscribe({
          next: (response: any) => {
            if(response && response['status'] === 'Y'){
              alert(response.message);
              this.onLoad();
              this.selectedGallery.reset();
            }
          }
        })
      }
  
}
