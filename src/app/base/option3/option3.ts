import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-option3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './option3.html',
})
export class Option3 {
  @Input() options: any[] = [];
  @Input() questionId!: number;
  @Input() checkedAnswers: { [questionId: number]: number } = {};
  @Output() selected = new EventEmitter<number>();

  select(optionId: number) {
    this.selected.emit(optionId);
  }

  isChecked(optionId: number) {
    return this.checkedAnswers[this.questionId] === optionId;
  }
}
