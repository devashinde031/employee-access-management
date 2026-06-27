package com.company.employeeaccessmanagement.controller;

import com.company.employeeaccessmanagement.Repository.ResourceAssignmentRepository;
import com.company.employeeaccessmanagement.Repository.ResourceRepository;
import com.company.employeeaccessmanagement.Repository.UserRepository;
import com.company.employeeaccessmanagement.entity.AssignmentRequest;
import com.company.employeeaccessmanagement.entity.Resource;
import com.company.employeeaccessmanagement.entity.ResourceAssignment;
import com.company.employeeaccessmanagement.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final UserRepository userRepo;
    private final ResourceRepository resourceRepo;
    private final ResourceAssignmentRepository assignmentRepo;

    @PostMapping
    public ResourceAssignment assign(
            @RequestBody AssignmentRequest request) {

        User employee =
                userRepo.findById(
                                request.getEmployeeId())
                        .orElseThrow();

        Resource resource =
                resourceRepo.findById(
                                request.getResourceId())
                        .orElseThrow();

        ResourceAssignment assignment =
                new ResourceAssignment();

        assignment.setEmployee(employee);
        assignment.setResource(resource);
        assignment.setAssignedAt(
                LocalDateTime.now());

        return assignmentRepo.save(
                assignment);
    }


//    @GetMapping("/my-resources")
//    @PreAuthorize("hasRole('EMPLOYEE')")
//    public List<Resource> myResources(
//            Authentication authentication) {
//
//        String email = authentication.getName();
//
//        User user =
//                UserRepository.findByEmail(email)
//                        .orElseThrow();
//
//        return assignmentRepo
//                .findByEmployeeId(user.getId())
//                .stream()
//                .map(ResourceAssignment::getResource)
//                .toList();
//    }
}
