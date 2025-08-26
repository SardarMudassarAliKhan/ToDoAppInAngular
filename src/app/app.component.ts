import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { TaskFormComponent } from './todo/task-form/task-form.component';
import { TaskListComponent } from './todo/task-list/task-list.component';
import { TaskFilterComponent } from './todo/task-filter/task-filter.component';
import { Task } from './Models/Task';
import { TaskServiceService } from './Services/task-service.service';

@Component({
  selector: 'app-root',
  imports: [
    BrowserModule,
    FormsModule,
    MatButtonModule,
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonToggleModule,
    MatCardModule,
    TaskFormComponent,
    TaskListComponent,
    TaskFilterComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular To-Do App';
  tasks = signal<Task[]>([]);
  filter: any;

  constructor(private taskService: TaskServiceService) {
    this.tasks.set(this.taskService.getTasks());
  }

  private updateTasks(tasks: Task[]) {
    this.tasks.set(tasks);
    this.taskService.saveTasks(tasks);
  }

  onAddTask(title: string) {
    const newTask: Task = { id: Date.now(), title, completed: false };
    this.updateTasks([...this.tasks(), newTask]);
  }

  onToggleTask(id: number) {
    this.updateTasks(this.tasks().map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  onDeleteTask(id: number) {
    this.updateTasks(this.tasks().filter(t => t.id !== id));
  }

  onFilterChange(f: 'all' | 'completed' | 'pending') {
    this.filter.set(f);
  }

  filteredTasks() {
    switch (this.filter()) {
      case 'completed': return this.tasks().filter(t => t.completed);
      case 'pending': return this.tasks().filter(t => !t.completed);
      default: return this.tasks();
    }
  }
  
}
