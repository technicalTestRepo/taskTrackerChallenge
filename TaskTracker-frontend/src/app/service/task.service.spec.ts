import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { Page, Task, TaskService } from './task.service';

describe('TaskService tests!!!', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  const baseUrl = 'http://localhost:8080/api/hmcts/tasks';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should inject TaskService', () => {
    expect(service).toBeTruthy();
  });

  /**TEST GET ALL TASKS */
  it('should fetch all tasks', () => {
     const mockResponse = {
      content: [
        { id: 1, title: 'Task 1', description: '', status:'', dueDateTime: new Date() },
        { id: 2, title: 'Task 2', description: '', status:'', dueDateTime: new Date()  }
      ],
      totalElements: 2,
      totalPages: 1,
      size: 10,
      number: 0
    };

    service.getTasks().subscribe((response) => {
       expect(response).toEqual(mockResponse);
      expect(response.content.length).toBe(2);
      expect(response.content[0].title).toBe('Task 1');
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });
  

  /**TEST SAVE TASK (POST) */
  it('should save a task', () => {
    const mockTask = { id: 1, title: 'New Task' } as Task;

    service.saveTask(mockTask).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockTask);

    req.flush(mockTask);
  });

  
  /** TEST UPDATE TASK (PUT)*/
  it('should update a task', () => {
    const mockTask = { id: 1, title: 'Updated Task' } as Task;

    service.updateTask(mockTask).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockTask);

    req.flush(mockTask);
  });
  
  /** TEST DELETE TASK*/
  it('should delete a task by ID', () => {
    const taskId = 1;

    service.deleteTaskById(taskId).subscribe((response) => {
      expect(response).toBe('Task deleted');
    });

    const req = httpMock.expectOne(`${baseUrl}/${taskId}`);
    expect(req.request.method).toBe('DELETE');

    req.flush('Task deleted'); // backend text response
  });
});
