
package com.job.jobtrack.service;

import com.job.jobtrack.dto.LoginRequest;
import com.job.jobtrack.dto.LoginResponse;
import com.job.jobtrack.entity.Users;
import com.job.jobtrack.repository.UsersRepository;


import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsersRepository usersRepository;
    private final JwtService jwtService;

    // Inject the authentication manager, repository and JWT service.
    public AuthService(
            AuthenticationManager authenticationManager,
            UsersRepository usersRepository,
            JwtService jwtService) {

        this.authenticationManager = authenticationManager;
        this.usersRepository = usersRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {

        // Ask Spring Security to verify the supplied username and password.
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        // Authentication succeeded, so retrieve the corresponding user.
        Users user = usersRepository.findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        // Generate a JWT containing the authenticated username.
        String token = jwtService.generateToken(user.getUsername());

        // Return the token and basic user information to React.
        return new LoginResponse(
                token,
                user.getId(),
                user.getUsername(),
                user.getFullName()
        );
    }
}
