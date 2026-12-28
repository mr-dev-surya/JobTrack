
package com.job.jobtrack.controller;

import com.job.jobtrack.dto.ApiResponse;
import com.job.jobtrack.dto.JobOpportunityRequest;
import com.job.jobtrack.dto.JobOpportunityResponse;
import com.job.jobtrack.entity.Users;
import com.job.jobtrack.repository.UsersRepository;
import com.job.jobtrack.service.JobOpportunityService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;

import java.util.List;

@RestController
@RequestMapping("/jobtrack/opportunities")
public class JobOpportunityController {

    private final JobOpportunityService jobOpportunityService;
    private final UsersRepository usersRepository;

    // Constructor injection for the service and user repository.
    public JobOpportunityController(
            JobOpportunityService jobOpportunityService,
            UsersRepository usersRepository) {

        this.jobOpportunityService = jobOpportunityService;
        this.usersRepository = usersRepository;
    }

    // Gets the database ID of the currently authenticated user.
    private Long getCurrentUserId(Authentication authentication) {

        // Spring Security provides the username from the validated JWT.
        String username = authentication.getName();

        // Find the user and return their database ID.
        Users user = usersRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("Authenticated user not found"));

        return user.getId();
    }

    // Saves a new opportunity for the logged-in user.
    @PostMapping("/save")
    public ResponseEntity<ApiResponse<JobOpportunityResponse>> saveOpportunity(
            @Valid @RequestBody JobOpportunityRequest request,
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        JobOpportunityResponse response =
                jobOpportunityService.saveOpportunity(request, userId);

        ApiResponse<JobOpportunityResponse> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunity saved successfully",
                        response,
                        HttpStatus.CREATED.value()
                );

        return ResponseEntity.status(HttpStatus.CREATED).body(apiResponse);
    }

    // Retrieves all active opportunities belonging to the logged-in user.
    @GetMapping("/getAll")
    public ResponseEntity<ApiResponse<List<JobOpportunityResponse>>> getAllOpportunities(
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        List<JobOpportunityResponse> opportunities =
                jobOpportunityService.getAllOpportunities(userId);

        ApiResponse<List<JobOpportunityResponse>> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunities retrieved successfully",
                        opportunities,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }

    // Retrieves one opportunity using its ID.
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobOpportunityResponse>> getOpportunityById(
            @PathVariable Long id,
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        JobOpportunityResponse response =
                jobOpportunityService.getOpportunityById(id, userId);

        ApiResponse<JobOpportunityResponse> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunity retrieved successfully",
                        response,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }

    // Updates an existing opportunity belonging to the logged-in user.
    @PutMapping("/update/{id}")
    public ResponseEntity<ApiResponse<JobOpportunityResponse>> updateOpportunity(
            @PathVariable Long id,
            @Valid @RequestBody JobOpportunityRequest request,
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        JobOpportunityResponse response =
                jobOpportunityService.updateOpportunity(id, request, userId);

        ApiResponse<JobOpportunityResponse> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunity updated successfully",
                        response,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }

    // Soft-deletes an opportunity belonging to the logged-in user.
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteOpportunity(
            @PathVariable Long id,
            Authentication authentication) {

        Long userId = getCurrentUserId(authentication);

        jobOpportunityService.deleteOpportunity(id, userId);

        ApiResponse<Void> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunity deleted successfully",
                        null,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }


    // Searches the logged-in user's opportunities with pagination.
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Page<JobOpportunityResponse>>> searchOpportunities( @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,@RequestParam(defaultValue = "5") int size,

            Authentication authentication) {

        // Identify the logged-in user from the JWT.
        Long userId = getCurrentUserId(authentication);

        // Call the service to search and paginate opportunities.
        Page<JobOpportunityResponse> response =
                jobOpportunityService.searchOpportunities(
                        userId,
                        keyword,
                        page,
                        size
                );

        // Wrap the paginated result in the standard API response.
        ApiResponse<Page<JobOpportunityResponse>> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunities retrieved successfully",
                        response,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }


    // Searches and filters the logged-in user's opportunities.
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Page<JobOpportunityResponse>>> searchOpportunities(@RequestParam(required = false) String keyword,@RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,@RequestParam(defaultValue = "5") int size,

            Authentication authentication) {

        // Identify the authenticated user.
        Long userId = getCurrentUserId(authentication);

        // Search using keyword, status and pagination.
        Page<JobOpportunityResponse> response =
                jobOpportunityService.searchOpportunities(
                        userId,
                        keyword,
                        status,
                        page,
                        size
                );

        ApiResponse<Page<JobOpportunityResponse>> apiResponse =
                new ApiResponse<>(
                        true,
                        "Job opportunities retrieved successfully",
                        response,
                        HttpStatus.OK.value()
                );

        return ResponseEntity.ok(apiResponse);
    }


}
