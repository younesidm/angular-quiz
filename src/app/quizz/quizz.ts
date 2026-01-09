import { Component } from '@angular/core';
import { qz } from '../data/d';

type Mode = 'quiz' | 'review' | 'submit';

@Component({
  selector: 'app-quizz',
  standalone: true,
  templateUrl: './quizz.html',
})
export class QuizzComponent {
  name!: string;
  description!: string;
  questions!: any[];

  constructor() {
    this.name = qz.name;
    this.description = qz.description;
    this.questions = qz.questions;
  }
  data = qz;
  page = 0;
  mode: Mode = 'quiz';


  // store answers: questionId -> optionId
  answers: { [key: number]: number } = {};

  get question() {
    return this.data.questions[this.page];
  }

  selectAnswer(questionId: number, optionId: number) {
    if (this.mode !== 'submit') {
      this.answers[questionId] = optionId;
    }
  }

  next() {
    if (this.page < this.data.questions.length - 1) this.page++;
  }

  prev() {
    if (this.page > 0) this.page--;
  }

  goTo(index: number) {
    this.page = index;
  }

  setMode(mode: Mode) {
    this.mode = mode;
    if (mode === 'submit') {
      this.page = 0; // show all questions from start
    }
  }

  isAnswered(questionId: number): boolean {
    return this.answers[questionId] !== undefined;
  }

  isChecked(questionId: number, optionId: number): boolean {
    return this.answers[questionId] === optionId;
  }
}
