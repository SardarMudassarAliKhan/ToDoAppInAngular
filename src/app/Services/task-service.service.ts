import { Injectable } from '@angular/core';
import { Task } from '../Models/Task';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  

  private storageKey = 'tasks';
  private tasks: Task[] = [];

  constructor() { }

  //get tasks
  getTasks(): Task[] {
    return this.tasks;
  }

  //add task
  addTask(task: Task): void {
    this.tasks.push(task);
  }

  //remove task
  removeTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  //clear all tasks
  clearTasks(): void {
    this.tasks = [];
  }

  //update task
  updateTask(updatedTask: Task): void {
    const index = this.tasks.findIndex(task => task.id === updatedTask.id);
    if (index !== -1) {
      this.tasks[index] = updatedTask;
    }
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }
}
