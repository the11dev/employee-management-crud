package com.exam.studentcrud.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.exam.studentcrud.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}