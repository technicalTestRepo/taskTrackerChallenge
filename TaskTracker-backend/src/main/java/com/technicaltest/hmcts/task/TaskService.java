package com.technicaltest.hmcts.task;

import org.springframework.data.domain.Page;

public interface TaskService {

    Task createTask(Task entity);

    Task getTaskById(Long taskId);

    Page<Task> getTasks(int page, int size, String sortField, String sortDir);

    Task updateTask(Task entity);

    void deleteTask(Long taskId);
    

}
