package com.erm.controller;

import com.erm.dto.PayrollDTO;
import com.erm.model.Payroll;
import com.erm.service.PayrollService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@RequiredArgsConstructor
public class PayrollController {

    private final PayrollService payrollService;

    @GetMapping
    public ResponseEntity<List<Payroll>> getAllPayrolls() {
        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payroll> getPayrollById(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.getPayrollById(id));
    }

    @PostMapping
    public ResponseEntity<Payroll> createPayroll(
            @Valid @RequestBody PayrollDTO dto) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(payrollService.createPayroll(dto));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Payroll> updatePayrollStatus(
            @PathVariable Long id,
            @RequestParam Payroll.PaymentStatus status) {
        return ResponseEntity.ok(
                payrollService.updatePayrollStatus(id, status));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Payroll>> getPayrollByEmployee(
            @PathVariable Long employeeId) {
        return ResponseEntity.ok(
                payrollService.getPayrollByEmployee(employeeId));
    }

    @GetMapping("/month/{month}")
    public ResponseEntity<List<Payroll>> getPayrollByMonth(
            @PathVariable String month) {
        return ResponseEntity.ok(payrollService.getPayrollByMonth(month));
    }
}
