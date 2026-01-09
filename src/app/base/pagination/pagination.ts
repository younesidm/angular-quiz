import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.html',
})
export class Pagination {
  @Input() total = 0;
  @Input() current = 0;
  @Output() changePage = new EventEmitter<number>();

  goTo(i: number) {
    this.changePage.emit(i);
  }
}
