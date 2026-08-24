import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery implements OnInit {

  constructor(private api: Api,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
  window.scrollTo(0, 0);
  this.getGalleries();
 }

 galleries: any = [];
 
 sanitizeUrl(url: string){
  return this.sanitizer.bypassSecurityTrustResourceUrl(url);
 }
   getGalleries(): void {
     this.api.getGallaries().subscribe({
       next: (res: any) => {
        if (res && res.status === 'Y') {
          (res.data || []).forEach((obj: any) => {
            const imageUrl = obj && obj.imageUrl;
            if (Array.isArray(imageUrl)) {
              obj['images'] = imageUrl;
            } else if (typeof imageUrl === 'string' && imageUrl.length) {
              obj['images'] = imageUrl.split(',').map((s: string) => s.trim()).filter(Boolean);
            } else {
              obj['images'] = [];
            }
          });
          this.galleries = res.data || [];
        }
     },error: (err: any) => {
       console.error(err);
     }
     });
   }
}
