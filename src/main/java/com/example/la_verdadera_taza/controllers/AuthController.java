package com.example.la_verdadera_taza.controllers;

import com.example.la_verdadera_taza.models.User;
import com.example.la_verdadera_taza.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")

public class AuthController {
    
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> registeruser(@RequestBody User newUser){
        if (userRepository.existsByEmail(newUser.getEmail())){
            return ResponseEntity.badRequest().body("El correo ya se encuentra registrado.");
        }

        User savedUser = userRepository.save(newUser);
        return ResponseEntity.ok(savedUser);
    }
}
