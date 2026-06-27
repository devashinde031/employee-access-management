package com.company.employeeaccessmanagement.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name="resource_assignments")
@Getter
@Setter
public class ResourceAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Resource resource;

    @ManyToOne
    private User employee;

    @ManyToOne
    private User assignedBy;

    private LocalDateTime assignedAt;
}
