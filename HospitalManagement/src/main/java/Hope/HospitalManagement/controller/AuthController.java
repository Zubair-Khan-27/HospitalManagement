package Hope.HospitalManagement.controller;

import Hope.HospitalManagement.dto.LoginRequest;
import Hope.HospitalManagement.dto.LoginResponse;
import Hope.HospitalManagement.dto.RegisterRequest;

import Hope.HospitalManagement.service.AuthService;

import Hope.HospitalManagement.util.ApiPaths;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiPaths.Auth.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;


    @PostMapping("/register")
    public ResponseEntity<String> register( @Valid @RequestBody RegisterRequest request) {

        return ResponseEntity.ok(authService.register(request)  );
    }


    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login( @Valid @RequestBody LoginRequest request  ) {

        return ResponseEntity.ok(     authService.login(request)
        );
    }
}