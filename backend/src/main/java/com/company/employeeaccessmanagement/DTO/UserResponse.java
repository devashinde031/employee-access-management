package com.company.employeeaccessmanagement.DTO;


public record UserResponse(
        String name,
        String email,
        String role
) {
}
