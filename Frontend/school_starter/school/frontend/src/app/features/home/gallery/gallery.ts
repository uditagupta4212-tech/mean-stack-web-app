import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule, RouterModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
galleries: any = [];

  constructor(private api: Api) { }

  ngOnInit(): void {
    this.getGalleries();
  }

  getGalleryImage(gallery: any): string {
    const imageValue = gallery?.imageUrl ?? gallery?.imagesUrl ?? '';

    if (Array.isArray(imageValue)) {
      return imageValue[0] ?? '';
    }

    if (typeof imageValue === 'string') {
      const images = imageValue.split(',').map((item: string) => item.trim()).filter(Boolean);
      return images[0] ?? '';
    }

    return '';
  }

  getGalleries(): void {
    this.api.getGallaries().subscribe({
      next: (res: any) => {
        if( res && res.status === 'Y' ) {
          this.galleries = res.data;
      }
    },error: (err: any) => {
      console.error(err);
    }
    });
  }
}
