import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../Models/Task';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, MatCheckboxModule, MatIconModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
@Input() tasks: Task[] = [];
  @Output() toggleTask = new EventEmitter<number>();
  @Output() deleteTask = new EventEmitter<number>();
}
