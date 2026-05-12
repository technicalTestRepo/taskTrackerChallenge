package com.technicaltest.hmcts.task;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.stereotype.Service;

import com.technicaltest.hmcts.errorhandlers.ResourceNotFoundException;

@Service
public class TaskServiceImpl implements TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Override
    public Task createTask(Task entity) {

        Task savedTask = taskRepository.save(entity);
        return savedTask;
    }

    @Override
    public Task getTaskById(Long taskId) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task does not exist with id: " + taskId));
        return task;
    }

    @Override
    public Page<Task> getTasks(int page, int size, String sortField, String sortDir) {
        Pageable pageable = null;

        if (sortDir.equalsIgnoreCase("ASC")) {
            pageable = PageRequest.of(page, size, Sort.by(Direction.ASC, sortField));
        } else {
            pageable = PageRequest.of(page, size, Sort.by(Direction.DESC, sortField));
        }
        Page<Task> tasks = taskRepository.findAll(pageable);
        return tasks;
    }

    @Override
    public Task updateTask(Task entity) {
        Task updatedTask = taskRepository.save(entity);
        return updatedTask;
    }

    @Override
    public void deleteTask(Long taskId) {
        taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task does not exist with id: " + taskId));

        taskRepository.deleteById(taskId);
    }

}
