package com.erm.service;

import com.erm.dto.TaskDTO;
import com.erm.exception.ResourceNotFoundException;
import com.erm.model.Task;
import com.erm.repository.EmployeeRepository;
import com.erm.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Task not found with id: " + id));
    }

    @Transactional
    public Task createTask(TaskDTO dto) {
        var employee = employeeRepository.findById(dto.getAssignedToId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee not found with id: " + dto.getAssignedToId()));

        Task task = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .status(dto.getStatus() != null ?
                        dto.getStatus() : Task.TaskStatus.TODO)
                .priority(dto.getPriority() != null ?
                        dto.getPriority() : Task.TaskPriority.MEDIUM)
                .dueDate(dto.getDueDate())
                .assignedTo(employee)
                .build();

        return taskRepository.save(task);
    }

    @Transactional
    public Task updateTask(Long id, TaskDTO dto) {
        Task task = getTaskById(id);
        var employee = employeeRepository.findById(dto.getAssignedToId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee not found"));

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setStatus(dto.getStatus());
        task.setPriority(dto.getPriority());
        task.setDueDate(dto.getDueDate());
        task.setAssignedTo(employee);

        return taskRepository.save(task);
    }

    @Transactional
    public Task updateTaskStatus(Long id, Task.TaskStatus status) {
        Task task = getTaskById(id);
        task.setStatus(status);
        return taskRepository.save(task);
    }

    @Transactional
    public void deleteTask(Long id) {
        Task task = getTaskById(id);
        taskRepository.delete(task);
    }

    public List<Task> getTasksByEmployee(Long employeeId) {
        return taskRepository.findByAssignedToId(employeeId);
    }

    public List<Task> getTasksByStatus(Task.TaskStatus status) {
        return taskRepository.findByStatus(status);
    }
}
