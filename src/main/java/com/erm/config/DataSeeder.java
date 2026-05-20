package com.erm.config;

import com.erm.model.Employee;
import com.erm.model.Payroll;
import com.erm.model.Task;
import com.erm.model.User;
import com.erm.repository.EmployeeRepository;
import com.erm.repository.PayrollRepository;
import com.erm.repository.TaskRepository;
import com.erm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Automatically populates the database with sample data if it's empty,
 * ensuring the Employee Dashboard is dynamic and has data to display immediately.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final TaskRepository taskRepository;
    private final PayrollRepository payrollRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (employeeRepository.count() == 0) {
            String email = "alex.rivera@example.com";
            
            // 1. Create User for login
            if (!userRepository.existsByEmail(email)) {
                User user = User.builder()
                        .username("arivera")
                        .email(email)
                        .password(passwordEncoder.encode("password"))
                        .role(User.Role.USER)
                        .build();
                userRepository.save(user);
            }

            // 2. Create Employee
            Employee employee = Employee.builder()
                    .firstName("Alex")
                    .lastName("Rivera")
                    .email(email)
                    .department("Engineering")
                    .designation("Senior Developer")
                    .joiningDate(LocalDate.of(2024, 1, 15))
                    .phone("+1-555-0198")
                    .status(Employee.EmployeeStatus.ACTIVE)
                    .build();
            employee = employeeRepository.save(employee);

            // 3. Create Tasks
            Task task1 = Task.builder()
                    .title("Q4 Design System Audit")
                    .description("Reviewing accessibility compliance across all web components.")
                    .status(Task.TaskStatus.IN_PROGRESS)
                    .priority(Task.TaskPriority.HIGH)
                    .dueDate(LocalDate.of(2024, 10, 30))
                    .progress(65)
                    .assignedTo(employee)
                    .build();

            Task task2 = Task.builder()
                    .title("Mobile UI Component Library")
                    .description("Documentation for React Native components.")
                    .status(Task.TaskStatus.TODO)
                    .priority(Task.TaskPriority.MEDIUM)
                    .dueDate(LocalDate.of(2024, 11, 5))
                    .progress(20)
                    .assignedTo(employee)
                    .build();

            Task task3 = Task.builder()
                    .title("User Feedback Analysis")
                    .description("Aggregating Q3 survey results into key insights report.")
                    .status(Task.TaskStatus.IN_PROGRESS)
                    .priority(Task.TaskPriority.LOW)
                    .dueDate(LocalDate.now().plusDays(1))
                    .progress(40)
                    .assignedTo(employee)
                    .build();

            Task task4 = Task.builder()
                    .title("Old task")
                    .description("Completed task.")
                    .status(Task.TaskStatus.COMPLETED)
                    .priority(Task.TaskPriority.LOW)
                    .dueDate(LocalDate.now().minusDays(5))
                    .progress(100)
                    .assignedTo(employee)
                    .build();

            taskRepository.save(task1);
            taskRepository.save(task2);
            taskRepository.save(task3);
            taskRepository.save(task4);

            // 4. Create Payroll
            Payroll payroll = Payroll.builder()
                    .employee(employee)
                    .basicSalary(6000.0)
                    .hra(1500.0)
                    .allowances(1200.0)
                    .deductions(250.0)
                    .netSalary(8450.0) // Matches design
                    .paymentMonth("Oct-2024")
                    .paymentDate(LocalDate.now())
                    .paymentStatus(Payroll.PaymentStatus.PROCESSED)
                    .build();
            payrollRepository.save(payroll);
            
            System.out.println("✅ Sample Employee, Tasks, and Payroll seeded successfully!");
        }
    }
}
