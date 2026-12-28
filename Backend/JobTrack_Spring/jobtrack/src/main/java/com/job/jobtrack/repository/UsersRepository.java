
package com.job.jobtrack.repository;

import com.job.jobtrack.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsersRepository extends JpaRepository<Users, Long> {

    // Find a user by their login username.
    Optional<Users> findByUsername(String username);

    // Check whether the username is already registered.
    boolean existsByUsername(String username);

    // Check whether the email is already registered.
    boolean existsByEmail(String email);
}
