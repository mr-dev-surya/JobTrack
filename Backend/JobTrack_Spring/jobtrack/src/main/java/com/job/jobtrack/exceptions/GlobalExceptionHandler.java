package com.job.jobtrack.exceptions;


import com.job.jobtrack.dto.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Handles invalid business input, such as duplicate usernames.
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiResponse<Void>> handleIllegalArgument(
            IllegalArgumentException exception) {

        return buildErrorResponse(
                exception.getMessage(),
                HttpStatus.BAD_REQUEST
        );
    }

    // Handles invalid login credentials.
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ApiResponse<Void>> handleBadCredentials(
            BadCredentialsException exception) {

        return buildErrorResponse(
                "Invalid username or password",
                HttpStatus.UNAUTHORIZED
        );
    }

    // Handles attempts to log in using a disabled account.
    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<ApiResponse<Void>> handleDisabledAccount(
            DisabledException exception) {

        return buildErrorResponse(
                "User account is disabled",
                HttpStatus.FORBIDDEN
        );
    }

    // Handles validation errors from @Valid request DTOs.
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidation(
            MethodArgumentNotValidException exception) {

        // Use the first validation error as the response message.
        String message = exception.getBindingResult()
                .getFieldErrors()
                .stream()
                .findFirst()
                .map(error -> error.getDefaultMessage())
                .orElse("Invalid request data");

        return buildErrorResponse(message, HttpStatus.BAD_REQUEST);
    }

    // Handles requests for records that do not exist.
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotFound(
            ResourceNotFoundException exception) {

        return buildErrorResponse(
                exception.getMessage(),
                HttpStatus.NOT_FOUND
        );
    }

    // Handles unexpected application errors.
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGeneralException(
            Exception exception) {

        return buildErrorResponse(
                "An unexpected error occurred",
                HttpStatus.INTERNAL_SERVER_ERROR
        );
    }

    // Creates a consistent error response for all exception handlers.
    private ResponseEntity<ApiResponse<Void>> buildErrorResponse(
            String message,
            HttpStatus status) {

        ApiResponse<Void> response = new ApiResponse<>(
                false,
                message,
                null,
                status.value()
        );

        return ResponseEntity.status(status).body(response);
    }
}
