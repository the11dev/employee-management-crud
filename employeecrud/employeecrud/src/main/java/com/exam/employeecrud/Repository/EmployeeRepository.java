package com.exam.employeecrud.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.exam.employeecrud.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
}