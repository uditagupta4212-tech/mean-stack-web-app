import { Component } from '@angular/core';
import { ContactFormComponent } from '../../components/contact-form/contact-form';
import { Map } from '../../components/map/map';

@Component({
  selector: 'app-contact',
  imports: [ContactFormComponent, Map],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {}
