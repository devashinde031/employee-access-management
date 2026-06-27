package com.company.employeeaccessmanagement.controller;

import com.company.employeeaccessmanagement.Repository.ResourceRepository;
import com.company.employeeaccessmanagement.entity.Resource;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceRepository repository;

    @PostMapping
    public Resource create(
            @RequestBody Resource resource) {

        resource.setCreatedAt(
                LocalDateTime.now());

        return repository.save(resource);
    }

    @GetMapping
    public List<Resource> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Resource getById(
            @PathVariable Long id) {

        return repository.findById(id)
                .orElseThrow();
    }

    @PutMapping("/{id}")
    public Resource update(
            @PathVariable Long id,
            @RequestBody Resource resource) {

        resource.setId(id);

        return repository.save(resource);
    }

    @DeleteMapping("/{id}")
    public void delete(
            @PathVariable Long id) {

        repository.deleteById(id);
    }
}