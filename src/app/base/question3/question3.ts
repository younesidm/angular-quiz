import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Option3 } from '../option3/option3';

@Component({
  selector: 'app-question3',
  standalone: true,
  imports: [Option3],
  templateUrl: './question3.html',
})
export class Question3Component {
  @Input() question: any;
  @Input() checkedAnswers: { [questionId: number]: number } = {};
  @Output() answered = new EventEmitter<{ questionId: number; optionId: number }>();

  onSelect(optionId: number) {
    this.answered.emit({ questionId: this.question.id, optionId });
  }

  isChecked(optionId: number) {
    return this.checkedAnswers[this.question.id] === optionId;
  }
}
