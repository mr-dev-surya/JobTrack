
package com.job.jobtrack.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class JobOpportunityResponse {

    // Unique opportunity ID.
    private Long id;

    // Job information.
    private String jobTitle;
    private String companyName;
    private String location;
    private String description;
    private String jobUrl;

    // Salary information.
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;

    // Current opportunity status.
    private String status;

    // Date and time when the opportunity was saved.
    private LocalDateTime savedOn;
}
