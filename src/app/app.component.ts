import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-portfolio';
}


// Answer-Task2:

// 1)  What is the purpose of the src/app/ folder?
// // The src/app/ folder is the main folder of your application and contains all the components and services for the app.

// 2)  What does app.component.ts contain? 
// app.component.ts contains the main class of the application with metadata like selector, templateUrl, and styleUrls.

// 3)  What is the role of app.module.ts? 
// app.module.ts is the main module file that gathers all components and services and defines dependencies.

// 4)  Where would you add global CSS styles? 
// Global CSS can be added in src/styles.css

// 5)  What does angular.json control? 
// angular.json controls the project configuration, including paths, scripts, and styles.