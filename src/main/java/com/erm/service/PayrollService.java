package com.erm.service;

import com.erm.dto.PayrollDTO;
import com.erm.exception.ResourceNotFoundException;
import com.erm.model.Payroll;
import com.erm.repository.EmployeeRepository;
import com.erm.repository.PayrollRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    public Payroll getPayrollById(Long id) {
        return payrollRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Payroll record not found with id: " + id));
    }

    @Transactional
    public Payroll createPayroll(PayrollDTO dto) {
        payrollRepository.findByEmployeeIdAndPaymentMonth(
                dto.getEmployeeId(), dto.getPaymentMonth())
                .ifPresent(p -> {
                    throw new RuntimeException("Payroll already processed for " +
                            dto.getPaymentMonth());
                });

        var employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee not found with id: " + dto.getEmployeeId()));

        double hra = dto.getHra() != null ? dto.getHra() : 0.0;
        double allowances = dto.getAllowances() != null ? dto.getAllowances() : 0.0;
        double deductions = dto.getDeductions() != null ? dto.getDeductions() : 0.0;
        double netSalary = dto.getBasicSalary() + hra + allowances - deductions;

        Payroll payroll = Payroll.builder()
                .employee(employee)
                .basicSalary(dto.getBasicSalary())
                .hra(hra)
                .allowances(allowances)
                .deductions(deductions)
                .netSalary(netSalary)
                .paymentDate(dto.getPaymentDate())
                .paymentMonth(dto.getPaymentMonth())
                .paymentStatus(dto.getPaymentStatus() != null ?
                        dto.getPaymentStatus() : Payroll.PaymentStatus.PENDING)
                .build();

        return payrollRepository.save(payroll);
    }

    @Transactional
    public Payroll updatePayrollStatus(Long id, Payroll.PaymentStatus status) {
        Payroll payroll = getPayrollById(id);
        payroll.setPaymentStatus(status);
        return payrollRepository.save(payroll);
    }

    public List<Payroll> getPayrollByEmployee(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId);
    }

    public List<Payroll> getPayrollByMonth(String month) {
        return payrollRepository.findByPaymentMonth(month);
    }
}
