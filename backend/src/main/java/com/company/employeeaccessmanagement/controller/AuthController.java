package com.company.employeeaccessmanagement.controller;

import com.company.employeeaccessmanagement.DTO.AuthResponse;
import com.company.employeeaccessmanagement.DTO.RefreshTokenRequest;
import com.company.employeeaccessmanagement.DTO.UserResponse;
import com.company.employeeaccessmanagement.Repository.UserRepository;
import com.company.employeeaccessmanagement.entity.User;
import com.company.employeeaccessmanagement.service.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/me")
    public UserResponse me(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        return new UserResponse(
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
    }



    @PostMapping("/logout")
    public ResponseEntity<String> logout() {

        return ResponseEntity.ok(
                "Logged out successfully");
    }


    @PostMapping("/refresh-token")
    public AuthResponse refreshToken(
            @RequestBody RefreshTokenRequest request) {

        String email =
                JwtService.extractUsername(
                        request.refreshToken());

        User user =
                userRepository.findByEmail(email)
                        .orElseThrow();

        String accessToken =
                JwtService.generateAccessToken(
                        user.getEmail(),
                        user.getRole().name());

        return new AuthResponse(
                accessToken,
                request.refreshToken(),
                user.getRole().name()
        );
    }
}