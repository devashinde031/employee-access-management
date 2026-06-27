package com.company.employeeaccessmanagement.Repository;

import com.company.employeeaccessmanagement.entity.ResourceAssignment;
import com.company.employeeaccessmanagement.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResourceAssignmentRepository
        extends JpaRepository<ResourceAssignment, Long> {

    List<ResourceAssignment>
    findByEmployee(User employee);
}
