import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})


export class HeaderComponent {
  // Interpolation
  studentName = 'Anoud Alsaidi';

  // Property Binding
  profileImage = 'https://img.freepik.com/premium-vector/ramadan-kareem-arabic-lettering-design_876644-493.jpg?semt=ais_hybrid&w=740&q=80';
    isDisabled = true;

  // Event Binding
  message = '';

  onButtonClick() {
    this.message = 'Button was clicked!';
  }
}

