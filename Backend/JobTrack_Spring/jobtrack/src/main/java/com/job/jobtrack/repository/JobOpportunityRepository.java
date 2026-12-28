
package com.job.jobtrack.repository;

import com.job.jobtrack.entity.JobOpportunity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JobOpportunityRepository
        extends JpaRepository<JobOpportunity, Long> {

    // Retrieves all active opportunities belonging to a particular user.
    List<JobOpportunity> findByUser_IdAndDeletionFlagFalse(Long userId);

    // Retrieves one active opportunity only if it belongs to the given user.
    Optional<JobOpportunity> findByIdAndUser_IdAndDeletionFlagFalse(
            Long id,
            Long userId
    );


    // Searches active opportunities belonging to a user by job title or company name.
    @Query("""
            SELECT j FROM JobOpportunity j
            WHERE j.user.id = :userId
            AND j.deletionFlag = false
            AND (
                LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%'))
                OR LOWER(j.companyName) LIKE LOWER(CONCAT('%', :keyword, '%'))
            )
            """)
    Page<JobOpportunity> searchOpportunities(
            @Param("userId") Long userId,
            @Param("keyword") String keyword,
            Pageable pageable
    );


    // Searches active opportunities by keyword and optional status.
    @Query("""
            SELECT j FROM JobOpportunity j
            WHERE j.user.id = :userId
            AND j.deletionFlag = false
            AND (
                :keyword IS NULL
                OR :keyword = ''
                OR LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%'))
                OR LOWER(j.companyName) LIKE LOWER(CONCAT('%', :keyword, '%'))
            )
            AND (
                :status IS NULL
                OR :status = ''
                OR j.status = :status
            )
            """)
    Page<JobOpportunity> searchOpportunities(
            @Param("userId") Long userId,
            @Param("keyword") String keyword,
            @Param("status") String status,
            Pageable pageable
    );


}
