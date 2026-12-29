package com.example.la_verdadera_taza.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.la_verdadera_taza.models.User;
import com.example.la_verdadera_taza.repositories.UserRepository;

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
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail()).orElse(null);

        if (user == null || !user.getPassword_hash().equals(loginRequest.getPassword_hash())) {
            return ResponseEntity.status(401).body("Correo o contraseña incorrectos");
        }

        return ResponseEntity.ok(user);
    }
}

