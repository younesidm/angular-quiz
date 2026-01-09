import { Component } from '@angular/core';
import { Question3Component } from '../question3/question3';
import { Pagination } from '../pagination/pagination';

import { qz } from '../../data/d';

@Component({
  selector: 'app-quiz3',
  standalone: true,
  imports: [Question3Component, Pagination],
  templateUrl: './quiz3.html',
})
export class Quiz3Component {
  data = qz;
  page = 0;

  selectedAnswers: { [questionId: number]: number } = {};

  next() {
    if (this.page < this.data.questions.length - 1) this.page++;
  }

  prev() {
    if (this.page > 0) this.page--;
  }

  goTo(pageIndex: number) {
    this.page = pageIndex;
  }

  onAnswer(questionId: number, optionId: number) {
    this.selectedAnswers[questionId] = optionId;
  }

  isChecked(questionId: number, optionId: number) {
    return this.selectedAnswers[questionId] === optionId;
  }
}
