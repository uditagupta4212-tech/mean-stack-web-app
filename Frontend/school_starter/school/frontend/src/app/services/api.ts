import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Api {
  apiBaseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getImageUrl(image: string | null | undefined): string {
    if (!image) {
      return '';
    }

    if (/^(https?:|data:|blob:)/i.test(image)) {
      return image;
    }

    const apiOrigin = new URL(this.apiBaseUrl).origin;
    return `${apiOrigin}/${image.replace(/^\/+/, '')}`;
  }

  getNotices() {
    return this.http.get(`${this.apiBaseUrl}/notice`);
  }

  getEvents() {
    return this.http.get(`${this.apiBaseUrl}/notice`);
  }

    addNotices(formData: any) {
    return this.http.post(`${this.apiBaseUrl}/notice`, formData);
  }

  updateNotices(id: string, formData: any) {
    return this.http.put(`${this.apiBaseUrl}/notice/${id}`, formData);
  }

   deleteNotices(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/notice/${id}`);
  }

   
  addEvents(formData: any) {
    return this.http.post(`${this.apiBaseUrl}/event`, formData);
  }

  updateEvents(id: string, formData: any) {
    return this.http.put(`${this.apiBaseUrl}/event/${id}`, formData);
  }

   deleteevents(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/event/${id}`);
  }

  getGallaries() {
    return this.http.get(`${this.apiBaseUrl}/gallery`);
  }

  addGallaries(formData: any) {
    return this.http.post(`${this.apiBaseUrl}/gallery`, formData);
  }

  updateGallaries(id: string, formData: any) {
    return this.http.put(`${this.apiBaseUrl}/gallery/${id}`, formData);
  }

  DeleteGallaries(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/gallery/${id}`);
  }

  getTeacher(){
    return this.http.get(`${this.apiBaseUrl}/teacher`)
  }

  addTeachers(formData: any) {
    return this.http.post(`${this.apiBaseUrl}/teacher`, formData);
  }

  updateTeachers(id: string, formData: any) {
    return this.http.put(`${this.apiBaseUrl}/teacher/${id}`, formData);
  }

  deleteTeachers(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/teacher/${id}`);
  }

  submitForm(data: any){
    return this.http.post(`${this.apiBaseUrl}/contact`, data)
  }

  getContacts() {
    return this.http.get(`${this.apiBaseUrl}/contact`);
  }

  deleteContact(id: string) {
    return this.http.delete(`${this.apiBaseUrl}/contact/${id}`);
  }
}
