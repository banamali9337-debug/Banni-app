import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html'
})
export class ContactComponent {

  name = '';
  email = '';

  submitForm() {

    alert(
      `Name: ${this.name}
Email: ${this.email}`
    );

  }
}
