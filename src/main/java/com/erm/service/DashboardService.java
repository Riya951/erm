package com.erm.service;

import com.erm.dto.DashboardDTO;
import com.erm.dto.TaskDTO;
import com.erm.model.Employee;
import com.erm.model.Payroll;
import com.erm.model.Task;
import com.erm.model.User;
import com.erm.repository.EmployeeRepository;
import com.erm.repository.PayrollRepository;
import com.erm.repository.TaskRepository;
import com.erm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final TaskRepository taskRepository;
    private final PayrollRepository payrollRepository;
    private final UserRepository userRepository;

    public DashboardDTO getEmployeeDashboard(String username) {
        // Fetch the user first to get their email
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        // Find Employee by email
        Employee employee = employeeRepository.findByEmail(user.getEmail())
                .orElseThrow(() -> new RuntimeException("Employee record not found for email: " + user.getEmail()));

        List<Task> allTasks = taskRepository.findByAssignedToId(employee.getId());
        
        int totalTasks = allTasks.size();
        int completedTasks = (int) allTasks.stream()
                .filter(t -> t.getStatus() == Task.TaskStatus.COMPLETED)
                .count();
                
        int upcomingDeadlines = (int) allTasks.stream()
                .filter(t -> t.getStatus() != Task.TaskStatus.COMPLETED && 
                             t.getDueDate() != null && 
                             !t.getDueDate().isBefore(LocalDate.now()))
                .count();

        // Get Current Salary (most recent payroll)
        List<Payroll> payrolls = payrollRepository.findByEmployeeId(employee.getId());
        double currentSalary = 0;
        if (!payrolls.isEmpty()) {
            currentSalary = payrolls.get(payrolls.size() - 1).getNetSalary();
        }

        // Active Tasks DTOs
        List<TaskDTO> activeTasks = allTasks.stream()
                .filter(t -> t.getStatus() != Task.TaskStatus.COMPLETED)
                .map(TaskDTO::fromEntity)
                .collect(Collectors.toList());

        // Dummy Attendance and Productivity for now (could be entities later)
        double attendancePercentage = 98.5;
        int productivityScore = 94;

        return DashboardDTO.builder()
                .employeeName(employee.getFirstName() + " " + employee.getLastName())
                .employeeIdString("EMP-" + employee.getJoiningDate().getYear() + "-" + String.format("%03d", employee.getId()))
                .totalTasks(totalTasks)
                .completedTasks(completedTasks)
                .upcomingDeadlines(upcomingDeadlines)
                .currentSalary(currentSalary)
                .attendancePercentage(attendancePercentage)
                .productivityScore(productivityScore)
                .activeTasks(activeTasks)
                .build();
    }
}
