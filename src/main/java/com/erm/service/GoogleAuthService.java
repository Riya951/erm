package com.erm.service;

import com.erm.dto.JwtResponse;
import com.erm.model.User;
import com.erm.repository.UserRepository;
import com.erm.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
import java.util.UUID;

/**
 * Handles Google OAuth authentication.
 *
 * Flow:
 *   1. Frontend sends an OAuth2 access_token obtained via @react-oauth/google
 *   2. We call Google's userinfo endpoint to get the user's profile
 *   3. If the user already exists (by email) → issue a JWT (login)
 *   4. If the user is new → auto-create with role USER → issue a JWT (register)
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class GoogleAuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;

    @Value("${google.client-id}")
    private String googleClientId;

    private static final String GOOGLE_USERINFO_URL =
            "https://www.googleapis.com/oauth2/v3/userinfo";

    @SuppressWarnings("unchecked")
    public JwtResponse authenticateWithGoogle(String accessToken) {
        // Call Google's userinfo endpoint with the access token
        RestTemplate restTemplate = new RestTemplate();
        Map<String, Object> userInfo;
        try {
            userInfo = restTemplate.getForObject(
                    GOOGLE_USERINFO_URL + "?access_token=" + accessToken,
                    Map.class
            );
        } catch (Exception e) {
            log.error("Failed to fetch Google user info: {}", e.getMessage());
            throw new RuntimeException("Invalid Google access token");
        }

        if (userInfo == null || userInfo.get("email") == null) {
            throw new RuntimeException("Could not retrieve email from Google");
        }

        String email = (String) userInfo.get("email");
        String name  = (String) userInfo.getOrDefault("name", email.split("@")[0]);
        String sub   = (String) userInfo.getOrDefault("sub", "");

        // Find or create user
        User user = userRepository.findByEmail(email)
                .orElseGet(() -> createGoogleUser(email, name, sub));

        String token = jwtTokenProvider.generateToken(user.getUsername(), user.getRole().name());
        return new JwtResponse(token, user.getUsername(), user.getRole().name());
    }

    private User createGoogleUser(String email, String name, String googleId) {
        // Derive a safe username from name, ensure uniqueness
        String baseUsername = name.toLowerCase().replaceAll("[^a-z0-9]", "");
        String username = baseUsername;
        int suffix = 1;
        while (userRepository.existsByUsername(username)) {
            username = baseUsername + suffix++;
        }

        User newUser = User.builder()
                .username(username)
                .email(email)
                // Google users don't use a password — store an unusable hash
                .password(UUID.randomUUID().toString())
                .googleId(googleId)
                .role(User.Role.USER)
                .build();

        return userRepository.save(newUser);
    }
}
