package com.company.employeeaccessmanagement.controller;

import com.company.employeeaccessmanagement.DTO.RoleUpdateRequest;
import com.company.employeeaccessmanagement.Repository.UserRepository;
import com.company.employeeaccessmanagement.entity.Role;
import com.company.employeeaccessmanagement.entity.User;
import com.company.employeeaccessmanagement.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UsersController {

    private final UserRepository userRepository;

    public UsersController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Autowired
    private UserService userService;
    
    @GetMapping
    public List<User> getUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public User getUser(
            @PathVariable Long id) {

        return userRepository.findById(id)
                .orElseThrow();
    }

    @PatchMapping("/{id}/role")
    public User updateRole(
            @PathVariable Long id,
            @RequestBody RoleUpdateRequest request) {

        User user = userRepository
                .findById(id)
                .orElseThrow();

        user.setRole(
                Role.valueOf(
                        request.role()));

        return userRepository.save(user);
    }
}
