
package com.job.jobtrack.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class JobOpportunityRequest {

    // Job title is mandatory.
    @NotBlank(message = "Job title is required")
    @Size(max = 150, message = "Job title cannot exceed 150 characters")
    private String jobTitle;

    // Company name is mandatory.
    @NotBlank(message = "Company name is required")
    @Size(max = 150, message = "Company name cannot exceed 150 characters")
    private String companyName;

    // Location is optional.
    @Size(max = 150, message = "Location cannot exceed 150 characters")
    private String location;

    // Job description is optional.
    private String description;

    // Original job posting URL is optional.
    @Size(max = 1000, message = "Job URL cannot exceed 1000 characters")
    private String jobUrl;

    // Minimum salary must be zero or a positive amount.
    @DecimalMin(value = "0.0", message = "Minimum salary cannot be negative")
    private BigDecimal salaryMin;

    // Maximum salary must be zero or a positive amount.
    @DecimalMin(value = "0.0", message = "Maximum salary cannot be negative")
    private BigDecimal salaryMax;

    // Validates that the maximum salary is not lower than the minimum.
    @AssertTrue(message = "Maximum salary must be greater than or equal to minimum salary")
    public boolean isSalaryRangeValid() {

        // No comparison is needed if either salary is not provided.
        if (salaryMin == null || salaryMax == null) {
            return true;
        }

        return salaryMax.compareTo(salaryMin) >= 0;
    }

    private String status;
}
