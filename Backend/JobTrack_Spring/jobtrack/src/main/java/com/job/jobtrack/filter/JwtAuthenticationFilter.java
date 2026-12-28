
package com.job.jobtrack.filter;

import com.job.jobtrack.security.CustomUserDetailsService;
import com.job.jobtrack.service.JwtService;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    // Injects the JWT utility and user lookup service.
    public JwtAuthenticationFilter(
            JwtService jwtService,
            CustomUserDetailsService userDetailsService) {

        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        // Read the Authorization header from the incoming request.
        String authorizationHeader = request.getHeader("Authorization");

        // Continue normally when the request has no Bearer token.
        if (authorizationHeader == null
                || !authorizationHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        // Remove the "Bearer " prefix to obtain the actual JWT.
        String token = authorizationHeader.substring(7);

        try {
            // Extract the username stored inside the JWT.
            String username = jwtService.extractUsername(token);

            // Authenticate only when the current request is not already authenticated.
            if (username != null
                    && SecurityContextHolder.getContext().getAuthentication() == null) {

                // Retrieve the user's stored details from the database.
                UserDetails userDetails =
                        userDetailsService.loadUserByUsername(username);

                // Validate the token against the retrieved user.
                if (jwtService.isTokenValid(token, userDetails)) {

                    // Create Spring Security's authenticated user object.
                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    // Attach request details to the authentication object.
                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );

                    // Store the authenticated user for this request.
                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);
                }
            }

        } catch (JwtException | IllegalArgumentException exception) {

            // Do not authenticate requests with malformed or expired tokens.
            SecurityContextHolder.clearContext();
        }

        // Continue the request through the remaining security filters.
        filterChain.doFilter(request, response);
    }
}
