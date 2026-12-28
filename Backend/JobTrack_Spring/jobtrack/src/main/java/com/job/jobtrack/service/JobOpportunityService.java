
package com.job.jobtrack.service;

import com.job.jobtrack.dto.JobOpportunityRequest;
import com.job.jobtrack.dto.JobOpportunityResponse;
import com.job.jobtrack.entity.JobOpportunity;
import com.job.jobtrack.entity.Users;
import com.job.jobtrack.repository.JobOpportunityRepository;
import com.job.jobtrack.repository.UsersRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class JobOpportunityService {

    private final JobOpportunityRepository jobOpportunityRepository;
    private final UsersRepository usersRepository;

    // Constructor injection provides the repositories required by this service.
    public JobOpportunityService(
            JobOpportunityRepository jobOpportunityRepository,
            UsersRepository usersRepository) {

        this.jobOpportunityRepository = jobOpportunityRepository;
        this.usersRepository = usersRepository;
    }

    // Saves a new opportunity for the authenticated user.
    public JobOpportunityResponse saveOpportunity(
            JobOpportunityRequest request,
            Long userId) {

        // Find the user who is saving this opportunity.
        Users user = usersRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Create a new entity and copy the request data.
        JobOpportunity opportunity = new JobOpportunity();

        opportunity.setUser(user);
        opportunity.setJobTitle(request.getJobTitle());
        opportunity.setCompanyName(request.getCompanyName());
        opportunity.setLocation(request.getLocation());
        opportunity.setDescription(request.getDescription());
        opportunity.setJobUrl(request.getJobUrl());
        opportunity.setSalaryMin(request.getSalaryMin());
        opportunity.setSalaryMax(request.getSalaryMax());

        // New opportunities start with SAVED status.
        opportunity.setStatus("SAVED");

        // The entity's @PrePersist callback sets savedOn and deletionFlag.
        opportunity.setSavedOn(LocalDateTime.now());
        opportunity.setDeletionFlag(false);

        // Save the entity in MySQL.
        JobOpportunity savedOpportunity =
                jobOpportunityRepository.save(opportunity);

        // Return a DTO rather than exposing the entity.
        return mapToResponse(savedOpportunity);
    }

    // Retrieves all active opportunities belonging to one user.
    public List<JobOpportunityResponse> getAllOpportunities(Long userId) {

        return jobOpportunityRepository
                .findByUser_IdAndDeletionFlagFalse(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Retrieves one active opportunity owned by the given user.
    public JobOpportunityResponse getOpportunityById(
            Long opportunityId,
            Long userId) {

        JobOpportunity opportunity = jobOpportunityRepository
                .findByIdAndUser_IdAndDeletionFlagFalse(
                        opportunityId,
                        userId
                )
                .orElseThrow(() ->
                        new RuntimeException("Job opportunity not found"));

        return mapToResponse(opportunity);
    }

    // Updates an existing opportunity without changing its owner or saved date.
    @Transactional
    public JobOpportunityResponse updateOpportunity(
            Long opportunityId,
            JobOpportunityRequest request,
            Long userId) {

        JobOpportunity opportunity = jobOpportunityRepository
                .findByIdAndUser_IdAndDeletionFlagFalse(
                        opportunityId,
                        userId
                )
                .orElseThrow(() ->
                        new RuntimeException("Job opportunity not found"));

        // Update the editable fields.
        opportunity.setJobTitle(request.getJobTitle());
        opportunity.setCompanyName(request.getCompanyName());
        opportunity.setLocation(request.getLocation());
        opportunity.setDescription(request.getDescription());
        opportunity.setJobUrl(request.getJobUrl());
        opportunity.setSalaryMin(request.getSalaryMin());
        opportunity.setSalaryMax(request.getSalaryMax());

        // Save the updated entity.
        JobOpportunity updatedOpportunity =
                jobOpportunityRepository.save(opportunity);

        return mapToResponse(updatedOpportunity);
    }

    // Soft-deletes an opportunity instead of permanently deleting its record.
    @Transactional
    public void deleteOpportunity(Long opportunityId, Long userId) {

        JobOpportunity opportunity = jobOpportunityRepository
                .findByIdAndUser_IdAndDeletionFlagFalse(
                        opportunityId,
                        userId
                )
                .orElseThrow(() ->
                        new RuntimeException("Job opportunity not found"));

        // Mark the record as deleted.
        opportunity.setDeletionFlag(true);

        jobOpportunityRepository.save(opportunity);
    }


    // Searches opportunities by keyword with pagination.
    public Page<JobOpportunityResponse> searchOpportunities(
            Long userId,
            String keyword,
            int page,
            int size) {

        // Reject invalid pagination values.
        if (page < 0 || size <= 0 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid page or size. Page must be non-negative and size must be between 1 and 100."
            );
        }

        // Sort results by oldest saved opportunity first.
        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.ASC, "savedOn")
        );

        // Call the repository search query.
        Page<JobOpportunity> opportunities =
                jobOpportunityRepository.searchOpportunities(
                        userId,
                        keyword == null ? "" : keyword.trim(),
                        pageable
                );

        // Convert each entity into a response DTO while preserving pagination.
        return opportunities.map(this::mapToResponse);
    }


    // Searches opportunities using keyword, status and pagination.
    public Page<JobOpportunityResponse> searchOpportunities(
            Long userId,
            String keyword,
            String status,
            int page,
            int size) {

        // Validate pagination values.
        if (page < 0 || size <= 0 || size > 100) {
            throw new IllegalArgumentException(
                    "Invalid page or size"
            );
        }

        // Normalize the optional search inputs.
        String searchKeyword = keyword == null ? "" : keyword.trim();
        String searchStatus = status == null ? "" : status.trim();

        // Sort by oldest saved opportunity first.
        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.ASC, "savedOn")
        );

        // Retrieve matching opportunities from the repository.
        Page<JobOpportunity> opportunities =
                jobOpportunityRepository.searchOpportunities(
                        userId,
                        searchKeyword,
                        searchStatus,
                        pageable
                );

        // Convert entities into response DTOs.
        return opportunities.map(this::mapToResponse);
    }


    // Converts the database entity into the response DTO.
    private JobOpportunityResponse mapToResponse(
            JobOpportunity opportunity) {

        return new JobOpportunityResponse(
                opportunity.getId(),
                opportunity.getJobTitle(),
                opportunity.getCompanyName(),
                opportunity.getLocation(),
                opportunity.getDescription(),
                opportunity.getJobUrl(),
                opportunity.getSalaryMin(),
                opportunity.getSalaryMax(),
                opportunity.getStatus(),
                opportunity.getSavedOn()
        );
    }
}
