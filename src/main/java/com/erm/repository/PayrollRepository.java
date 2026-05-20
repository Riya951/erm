package com.erm.repository;

import com.erm.model.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {
    List<Payroll> findByEmployeeId(Long employeeId);
    List<Payroll> findByPaymentMonth(String paymentMonth);
    Optional<Payroll> findByEmployeeIdAndPaymentMonth(Long employeeId, String paymentMonth);
}
