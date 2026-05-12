import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private url = `http://localhost:8080/api/hmcts/tasks`;

  http = inject(HttpClient);

  getTasks() {
    return this.http.get<Page<Task>>(`${this.url}`);
  }

  saveTask(task: Task) {
    return this.http.post<Task>(this.url, task);
  }

  updateTask(task: Task) {
    return this.http.put<Task>(this.url, task);
  }

  deleteTaskById(taskId: number) {
    return this.http.delete(`${this.url}/${taskId}`, { responseType: 'text' });
  }
}

export interface Task {
  id: number | null;
  title: string;
  description: string;
  status: string;
  dueDateTime: Date;
}

export interface Page<T> {
  content: T[];
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}
