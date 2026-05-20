package com.erm.dto;

import com.erm.model.Payroll;
import lombok.Data;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

@Data
public class PayrollDTO {

    @NotNull(message = "Employee ID is required")
    private Long employeeId;

    @NotNull(message = "Basic salary is required")
    @Positive(message = "Salary must be positive")
    private Double basicSalary;

    private Double hra;

    private Double allowances;

    private Double deductions;

    @NotNull(message = "Payment date is required")
    private LocalDate paymentDate;

    @NotBlank(message = "Payment month is required")
    private String paymentMonth;

    private Payroll.PaymentStatus paymentStatus;
}
