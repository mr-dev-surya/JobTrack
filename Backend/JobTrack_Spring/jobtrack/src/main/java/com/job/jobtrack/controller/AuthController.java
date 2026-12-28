
package com.job.jobtrack.controller;

import com.job.jobtrack.dto.ApiResponse;
import com.job.jobtrack.dto.LoginRequest;
import com.job.jobtrack.dto.LoginResponse;
import com.job.jobtrack.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    // Inject AuthService to handle login operations.
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Endpoint for user login.
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(
            @Valid @RequestBody LoginRequest request) {

        // Authenticate the user and generate a JWT.
        LoginResponse response = authService.login(request);

        // Wrap the login response in the common API response structure.
        ApiResponse<LoginResponse> apiResponse = new ApiResponse<>(
                true,
                "Login successful",
                response,
                HttpStatus.OK.value()
        );

        return ResponseEntity.ok(apiResponse);
    }
}
