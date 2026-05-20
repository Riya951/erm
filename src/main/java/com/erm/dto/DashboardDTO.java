package com.erm.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class DashboardDTO {
    private String employeeName;
    private String employeeIdString; // e.g. EMP-2024-089
    private int totalTasks;
    private int completedTasks;
    private int upcomingDeadlines;
    private double attendancePercentage;
    private double currentSalary;
    private int productivityScore;
    
    private List<TaskDTO> activeTasks;
}
