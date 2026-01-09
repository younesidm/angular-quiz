import { Component, signal } from '@angular/core';
import { QuizzComponent } from './quizz/quizz';
import { Quiz3Component } from './base/quiz3/quiz3';

@Component({
  selector: 'app-root',
  imports: [Quiz3Component],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
