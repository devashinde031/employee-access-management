package com.company.employeeaccessmanagement.DTO;

public record AuthResponse(String accessToken,
                           String refreshToken,
                           String role) {
}
