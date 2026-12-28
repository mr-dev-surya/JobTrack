
package com.job.jobtrack.service;

import com.job.jobtrack.dto.UserRequest;
import com.job.jobtrack.dto.UserResponse;
import com.job.jobtrack.entity.Users;
import com.job.jobtrack.repository.UsersRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserService {

    private final UsersRepository usersRepository;
    private final PasswordEncoder passwordEncoder;

    // Constructor injection for database access and password encoding.
    public UserService(
            UsersRepository usersRepository,
            PasswordEncoder passwordEncoder) {

        this.usersRepository = usersRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse registerUser(UserRequest request) {

        // Prevent duplicate usernames.
        if (usersRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        // Prevent duplicate email addresses.
        if (usersRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Create a new user entity from the registration request.
        Users user = new Users();

        user.setUsername(request.getUsername());

        // Encode the password before storing it.
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());

        // Enable the newly registered account.
        user.setIsActive(true);

        // Explicitly assign timestamps before saving.
        LocalDateTime now = LocalDateTime.now();
        user.setCreatedAt(now);
        user.setUpdatedAt(now);

        // Save the user entity in MySQL.
        Users savedUser = usersRepository.save(user);

        // Return only the required user information.
        return new UserResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getFullName(),
                savedUser.getEmail()
        );
    }
}
