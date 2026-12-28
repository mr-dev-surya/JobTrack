
package com.job.jobtrack.controller;

import com.job.jobtrack.dto.ApiResponse;
import com.job.jobtrack.dto.UserRequest;
import com.job.jobtrack.dto.UserResponse;
import com.job.jobtrack.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    // Inject UserService to execute registration logic.
    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Public endpoint for registering a new user.
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponse>> registerUser(
            @Valid @RequestBody UserRequest request) {

        // Delegate registration to the service layer.
        UserResponse response = userService.registerUser(request);

        // Return HTTP 201 Created after successful registration.
        ApiResponse<UserResponse> apiResponse = new ApiResponse<>(
                true,
                "User registered successfully",
                response,
                HttpStatus.CREATED.value()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(apiResponse);
    }
}
