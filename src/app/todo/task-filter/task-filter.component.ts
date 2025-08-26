import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-task-filter',
  imports: [CommonModule, MatButtonToggleModule],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.css'
})
export class TaskFilterComponent {
  @Output() filterChange = new EventEmitter<'all' | 'completed' | 'pending'>();
}
