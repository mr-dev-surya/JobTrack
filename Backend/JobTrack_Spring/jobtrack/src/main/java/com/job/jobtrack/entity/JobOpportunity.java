
package com.job.jobtrack.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_opportunities")
@Data
public class JobOpportunity {

    // Primary key for each job opportunity.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Each opportunity belongs to one registered user.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;


    // Job title: MySQL column is VARCHAR(255).
    @Column(name = "job_title", nullable = false, length = 255)
    private String jobTitle;

    // Company name: MySQL column is VARCHAR(255).
    @Column(name = "company_name", nullable = false, length = 255)
    private String companyName;

    // Location: MySQL column is VARCHAR(100).
    @Column(length = 100)
    private String location;

    // Maps Java's description field to MySQL's job_description column.
    @Column(name = "job_description", columnDefinition = "TEXT")
    private String description;

    // Job posting URL.
    @Column(name = "job_url", length = 1000)
    private String jobUrl;

    // Minimum salary.
    @Column(name = "salary_min", precision = 12, scale = 2)
    private BigDecimal salaryMin;

    // Maximum salary.
    @Column(name = "salary_max", precision = 12, scale = 2)
    private BigDecimal salaryMax;

    // MySQL status column is VARCHAR(50).
    @Column(nullable = false, length = 50)
    private String status = "SAVED";


    // Records when the opportunity was saved.
    @Column(name = "saved_on", nullable = false)
    private LocalDateTime savedOn;

    // Soft deletion: false means the opportunity is available.
    @Column(name = "deletion_flag", nullable = false)
    private Boolean deletionFlag = false;

    // Automatically sets the saved date before inserting a new record.
    @PrePersist
    protected void onCreate() {
        if (savedOn == null) {
            savedOn = LocalDateTime.now();
        }

        if (status == null) {
            status = "SAVED";
        }

        if (deletionFlag == null) {
            deletionFlag = false;
        }
    }
}
